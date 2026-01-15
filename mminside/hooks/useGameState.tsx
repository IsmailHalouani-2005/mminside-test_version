"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GAME_TIMELINE } from '@/app/data/gameTimeline';
import { getSession } from '@/lib/session';

interface GameStateContextType {
    currentStep: string;
    goToNextStep: (nextStepId?: string) => void;
    nextStep: () => void;
    setStep: (stepId: string) => void;
    isLoaded: boolean;
    simulatedPlayerId: string;
    stepProgress: Record<string, boolean>;
    validatePlayerStep: (playerId: string) => void;
}

const GameStateContext = createContext<GameStateContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
    const [currentStep, setCurrentStep] = useState<string>('t0_1');
    const [isLoaded, setIsLoaded] = useState(false);
    
    // Mock/Simple implementation for legacy support (Geoguesseur etc.)
    const [simulatedPlayerId, setSimulatedPlayerId] = useState('p1');
    const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});

    useEffect(() => {
        // 1. Récupérer la session utilisateur (groupe)
        const session = getSession();
        const groupCode = session?.groupCode;

        if (groupCode) {
            // 2. Utiliser une clé spécifique au groupe pour le localStorage
            const storageKey = `gameCurrentStep_${groupCode}`;
            const savedStep = localStorage.getItem(storageKey);

            if (savedStep) {
                // Vérifier si l'étape existe dans la timeline
                const exists = GAME_TIMELINE.some(s => s.id === savedStep);
                if (exists) {
                    setCurrentStep(savedStep);
                }
            } else {
                // Si pas d'étape sauvegardée pour ce groupe, on commence au début
                // (C'est implicite car currentStep est initialisé à 't0_1')
                // On peut éventuellement nettoyer les anciennes clés si nécessaire
            }
        } else {
            // Pas de session de groupe, on utilise le comportement par défaut ou on reset
            // Pour l'instant on garde le comportement par défaut (t0_1)
        }
        
        // Load other states (Legacy support)
        const savedPlayer = localStorage.getItem('gamePlayerId');
        if (savedPlayer) setSimulatedPlayerId(savedPlayer);
        
        const savedProgress = localStorage.getItem('gameStepProgress');
        if (savedProgress) setStepProgress(JSON.parse(savedProgress));

        setIsLoaded(true);
    }, []);

    const goToNextStep = (nextStepId?: string) => {
        let nextId = nextStepId;

        if (!nextId) {
            const currentIndex = GAME_TIMELINE.findIndex(s => s.id === currentStep);
            if (currentIndex !== -1 && currentIndex < GAME_TIMELINE.length - 1) {
                nextId = GAME_TIMELINE[currentIndex + 1].id;
            } else {
                console.log("End of timeline reached");
                return;
            }
        }

        if (nextId) {
            setCurrentStep(nextId);
            
            // Sauvegarder l'étape avec la clé du groupe
            const session = getSession();
            if (session?.groupCode) {
                const storageKey = `gameCurrentStep_${session.groupCode}`;
                localStorage.setItem(storageKey, nextId);
            } else {
                // Fallback si pas de groupe (dev mode sans groupe)
                localStorage.setItem('gameCurrentStep', nextId);
            }
        }
    };

    // Alias for components expecting nextStep()
    const nextStep = () => goToNextStep();

    const setStep = (stepId: string) => {
        const exists = GAME_TIMELINE.some(s => s.id === stepId);
        if (exists) {
            setCurrentStep(stepId);
            
            const session = getSession();
            if (session?.groupCode) {
                const storageKey = `gameCurrentStep_${session.groupCode}`;
                localStorage.setItem(storageKey, stepId);
            } else {
                localStorage.setItem('gameCurrentStep', stepId);
            }
        }
    };
    
    const validatePlayerStep = (playerId: string) => {
        setStepProgress(prev => {
            const newProgress = { ...prev, [playerId]: true };
            localStorage.setItem('gameStepProgress', JSON.stringify(newProgress));
            return newProgress;
        });
    };

    const value = {
        currentStep,
        goToNextStep,
        nextStep,
        setStep,
        isLoaded,
        simulatedPlayerId,
        stepProgress,
        validatePlayerStep
    };

    return (
        <GameStateContext.Provider value={value}>
            {children}
        </GameStateContext.Provider>
    );
}

export function useGameState() {
    const context = useContext(GameStateContext);
    if (context === undefined) {
        throw new Error('useGameState must be used within a GameProvider');
    }
    return context;
}
