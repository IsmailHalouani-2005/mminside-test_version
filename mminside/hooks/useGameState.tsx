"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { StepId, STEP_IDS } from "@/types/game";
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
    const [playerId, setPlayerId] = useState<number | null>(null);
    const [simulatedPlayerId, setSimulatedPlayerId] = useState('p1');
    const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});

    // Initialisation : Récupérer l'état depuis le serveur
    useEffect(() => {
        const initGame = async () => {
            // 1. Récupérer la session
            const session = getSession();
            if (!session?.groupCode) return;

            // Récupérer l'ID du joueur depuis la session s'il existe (à adapter selon comment playerUid est stocké)
            // Ici on suppose que playerUid est l'ID numérique, sinon il faudrait une conversion
            if (session.playerUid) {
                const pId = parseInt(session.playerUid);
                if (!isNaN(pId)) setPlayerId(pId);
            }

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
            const levelId = STEP_IDS[nextStep];
            console.log(`[GameContext] Saving progress for team ${equipeId}: step ${nextStep} (level ID: ${levelId})`);
            try {
                const { saveTeamProgress, savePlayerProgress } = await import("@/services/api");
                
                // 1. Sauvegarder la progression de l'équipe
                await saveTeamProgress(equipeId, levelId, nextStep);
                
                // 2. Sauvegarder la progression du joueur courant s'il est identifié
                if (playerId) {
                     await savePlayerProgress(equipeId, playerId, nextStep, levelId);
                     console.log(`[GameContext] Saved player ${playerId} progress to ${nextStep}`);
                }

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
