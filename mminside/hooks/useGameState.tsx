"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { StepId } from "@/types/game";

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
    // État initial de démo
    const [currentStep, setCurrentStep] = useState<StepId>('01_RebusSecretariat');
    const [teamScore, setTeamScore] = useState(0);
    const [simulatedPlayerId, setSimulatedPlayerId] = useState('p1');
    const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});

    const goToNextStep = (nextStep: StepId) => {
        console.log(`[GameContext] Transitioning from ${currentStep} to ${nextStep}`);
        setCurrentStep(nextStep);
        setStepProgress({}); // Reset progress on step change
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
