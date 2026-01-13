"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { StepId } from "@/types/game";
import { getSession } from "@/lib/session";

interface GameContextType {
    currentStep: StepId;
    teamScore: number;
    goToNextStep: (nextStep: StepId) => void;
    addScore: (points: number) => void;
    simulatedPlayerId: string;
    setSimulatedPlayerId: (id: string) => void;
    stepProgress: Record<string, boolean>;
    validatePlayerStep: (playerId: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    // État initial
    const [currentStep, setCurrentStep] = useState<StepId>('01_RebusSecretariat');
    const [teamScore, setTeamScore] = useState(0);
    const [equipeId, setEquipeId] = useState<number | null>(null);
    const [simulatedPlayerId, setSimulatedPlayerId] = useState('p1');
    const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});

    // Initialisation : Récupérer l'état depuis le serveur
    useEffect(() => {
        const initGame = async () => {
            // 1. Récupérer la session
            const session = getSession();
            if (!session?.groupCode) return;

            try {
                // 2. Trouver l'ID équipe
                const { findEquipeCode, getTeamProgress } = await import("@/services/api");
                const equipeData = await findEquipeCode(session.groupCode);

                let eqId: number | null = null;
                if (Array.isArray(equipeData) && equipeData.length > 0) eqId = equipeData[0].id;
                else if (equipeData && 'id' in equipeData) eqId = (equipeData as any).id;

                if (eqId) {
                    setEquipeId(eqId);

                    // 3. Récupérer la progression
                    try {
                        const progress = await getTeamProgress(eqId);
                        if (progress && progress.current_step) {
                            // Validation basique pour s'assurer que c'est une StepId valide
                            setCurrentStep(progress.current_step as StepId);
                        }
                    } catch (e) {
                        // Pas de progression ou erreur, on reste sur le défaut
                        console.log("Pas de progression trouvée, début du jeu.");
                    }
                }
            } catch (e) {
                console.error("Erreur initGame", e);
            }
        };
        initGame();
    }, []);

    const goToNextStep = async (nextStep: StepId) => {
        console.log(`[GameContext] Transitioning from ${currentStep} to ${nextStep}`);
        setCurrentStep(nextStep);
        setStepProgress({}); // Reset progress on step change

        // Sauvegarde serveur
        if (equipeId) {
            console.log(`[GameContext] Saving progress for team ${equipeId}: step ${nextStep}`);
            try {
                const { saveTeamProgress } = await import("@/services/api");
                // On garde id_lvl à 1 (ou on pourrait le gérer) et on met à jour le current_step
                const res = await saveTeamProgress(equipeId, undefined, nextStep);
                console.log(`[GameContext] Save result:`, res);
            } catch (e) {
                console.error("Erreur sauvegarde progression", e);
            }
        } else {
            console.error("[GameContext] No equipeId found, cannot save progress!");
        }
    };

    const addScore = (points: number) => {
        setTeamScore((prev) => prev + points);
    };

    const validatePlayerStep = (playerId: string) => {
        setStepProgress(prev => ({
            ...prev,
            [playerId]: true
        }));
    };

    return (
        <GameContext.Provider value={{ currentStep, teamScore, goToNextStep, addScore, simulatedPlayerId, setSimulatedPlayerId, stepProgress, validatePlayerStep }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGameState = () => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error("useGameState must be used within a GameProvider");
    }
    return context;
};
