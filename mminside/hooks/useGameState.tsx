"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GAME_TIMELINE } from '@/app/data/gameTimeline';
import { getSession } from '@/lib/session';
import { STEP_IDS } from '@/types/game';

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
    const [equipeId, setEquipeId] = useState<number | null>(null);
    const [playerId, setPlayerId] = useState<number | null>(null);
    
    // Mock/Simple implementation for legacy support (Geoguesseur etc.)
    const [simulatedPlayerId, setSimulatedPlayerId] = useState('p1');
    const [stepProgress, setStepProgress] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const initGame = async () => {
            // 1. Récupérer la session utilisateur (groupe)
            const session = getSession();
            const groupCode = session?.groupCode;

            // Récupérer l'ID du joueur depuis la session s'il existe
            if (session?.playerUid) {
                const pId = parseInt(session.playerUid);
                if (!isNaN(pId)) setPlayerId(pId);
            }
            
            // Récupérer l'ID de l'équipe depuis la session s'il existe
            if (session?.equipeId) {
                const eId = parseInt(session.equipeId);
                if (!isNaN(eId)) setEquipeId(eId);
            }

            if (groupCode) {
                try {
                    // 2. Trouver l'ID équipe et la progression serveur
                    const { findEquipeCode, getTeamProgress } = await import("@/services/api");
                    
                    // Si on n'a pas l'ID équipe dans la session, on le cherche via l'API
                    let eqId = equipeId;
                    if (!eqId) {
                        const equipeData = await findEquipeCode(groupCode);
                        if (Array.isArray(equipeData) && equipeData.length > 0) eqId = equipeData[0].id;
                        else if (equipeData && 'id' in equipeData) eqId = (equipeData as any).id;
                        
                        if (eqId) setEquipeId(eqId);
                    }

                    if (eqId) {
                        // 3. Récupérer la progression depuis le serveur
                        try {
                            const progress = await getTeamProgress(eqId);
                            if (progress && progress.current_step) {
                                // Vérifier si l'étape existe dans la timeline
                                const exists = GAME_TIMELINE.some(s => s.id === progress.current_step);
                                if (exists) {
                                    setCurrentStep(progress.current_step);
                                }
                            }
                        } catch (e) {
                            console.log("Pas de progression trouvée sur le serveur, utilisation du localStorage ou défaut.");
                            // Fallback localStorage
                            const storageKey = `gameCurrentStep_${groupCode}`;
                            const savedStep = localStorage.getItem(storageKey);
                            if (savedStep) {
                                const exists = GAME_TIMELINE.some(s => s.id === savedStep);
                                if (exists) setCurrentStep(savedStep);
                            }
                        }
                    }
                } catch (e) {
                    console.error("Erreur initGame", e);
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
        };
        initGame();
    }, []); // Dépendance vide pour ne s'exécuter qu'une fois au montage

    const goToNextStep = async (nextStepId?: string) => {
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
            
            // Sauvegarder l'étape avec la clé du groupe (LocalStorage)
            const session = getSession();
            if (session?.groupCode) {
                const storageKey = `gameCurrentStep_${session.groupCode}`;
                localStorage.setItem(storageKey, nextId);
            } else {
                localStorage.setItem('gameCurrentStep', nextId);
            }

            // Sauvegarde Serveur
            if (equipeId) {
                // Utiliser STEP_IDS pour obtenir l'ID numérique de l'étape
                const levelId = STEP_IDS[nextId] || 1; // Fallback à 1 si non trouvé

                console.log(`[GameContext] Saving progress for team ${equipeId}: step ${nextId} (level ID: ${levelId})`);
                try {
                    const { saveTeamProgress, savePlayerProgress } = await import("@/services/api");
                    
                    // 1. Sauvegarder la progression de l'équipe
                    await saveTeamProgress(equipeId, levelId, nextId);
                    
                    // 2. Sauvegarder la progression du joueur courant s'il est identifié
                    if (playerId) {
                         await savePlayerProgress(equipeId, playerId, nextId, levelId);
                         console.log(`[GameContext] Saved player ${playerId} progress to ${nextId}`);
                    }
                } catch (e) {
                    console.error("Erreur sauvegarde progression serveur", e);
                }
            }
        }
    };

    // Alias for components expecting nextStep()
    const nextStep = () => goToNextStep();

    const setStep = async (stepId: string) => {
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

            // Sauvegarde Serveur (similaire à goToNextStep)
            if (equipeId) {
                const levelId = STEP_IDS[stepId] || 0;

                try {
                    const { saveTeamProgress, savePlayerProgress } = await import("@/services/api");
                    await saveTeamProgress(equipeId, levelId, stepId);
                    if (playerId) {
                         await savePlayerProgress(equipeId, playerId, stepId, levelId);
                    }
                } catch (e) {
                    console.error("Erreur sauvegarde progression serveur (setStep)", e);
                }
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
