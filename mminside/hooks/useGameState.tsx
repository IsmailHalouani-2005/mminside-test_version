"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { StepId } from "@/types/game";

interface GameContextType {
    currentStep: StepId;
    teamScore: number;
    goToNextStep: (nextStep: StepId) => void;
    addScore: (points: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    // État initial
    const [currentStep, setCurrentStep] = useState<StepId>('01_RebusSecretariat');
    const [teamScore, setTeamScore] = useState(0);
    const [equipeId, setEquipeId] = useState<number | null>(null);

    // Initialisation : Récupérer l'état depuis le serveur
    useEffect(() => {
        const initGame = async () => {
            // 1. Récupérer le code stocké
            const code = localStorage.getItem("groupCode");
            if (!code) return;

            try {
                // 2. Trouver l'ID équipe
                const { findEquipeCode, getTeamProgress } = await import("@/services/api"); // Import dynamique pour éviter les cycles si besoin
                const equipeData = await findEquipeCode(code);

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

    return (
        <GameContext.Provider value={{ currentStep, teamScore, goToNextStep, addScore }}>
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
