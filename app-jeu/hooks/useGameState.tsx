"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { StepId } from "@/types/game";

interface GameContextType {
    currentStep: StepId;
    teamScore: number;
    goToNextStep: (nextStep: StepId) => void;
    addScore: (points: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    // État initial de démo
    const [currentStep, setCurrentStep] = useState<StepId>('01_RebusSecretariat');
    const [teamScore, setTeamScore] = useState(0);

    const goToNextStep = (nextStep: StepId) => {
        console.log(`[GameContext] Transitioning from ${currentStep} to ${nextStep}`);
        setCurrentStep(nextStep);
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
