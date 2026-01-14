"use client";

import React, { useEffect } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';

export default function PoidsTransition() {
    const { goToNextStep } = useGameState();

    // Auto-advance after 2 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            goToNextStep('04_Hacking_Absurdia');
        }, 2000);

        return () => clearTimeout(timer);
    }, [goToNextStep]);

    return (
        <DebugWrapper title="03.3 Test de Poids" nextStep="04_Hacking_Absurdia">
            <div className="flex flex-col items-center justify-center gap-6 h-full text-center p-8">
                <div className="text-6xl animate-bounce">⚖️</div>
                <h2 className="text-2xl font-bold text-newGreen">Test Validé</h2>
                <p className="text-gray-600 max-w-md">
                    "Vous avez passé tous les tests de Nolan. Accès au système de piratage accordé."
                </p>
                <div className="text-sm text-gray-400 animate-pulse">
                    Transition automatique vers la prochaine étape...
                </div>
            </div>
        </DebugWrapper>
    );
}
