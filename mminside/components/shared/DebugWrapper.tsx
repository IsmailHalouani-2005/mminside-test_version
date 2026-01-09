import React from 'react';
import { useGameState } from '@/hooks/useGameState';
import { StepId } from '@/types/game';
import { Button } from '@/components/shared/Button';

interface DebugWrapperProps {
    title: string;
    nextStep: StepId;
    children?: React.ReactNode;
}

export const DebugWrapper: React.FC<DebugWrapperProps> = ({ title, nextStep, children }) => {
    const { goToNextStep } = useGameState();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <h1 className="text-3xl font-bold mb-4 text-center">{title}</h1>
            <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md mb-8">
                {children || <p className="text-gray-400 text-center italic">Contenu de l'étape à venir...</p>}
            </div>

            <div className="mt-8 p-4 border border-yellow-500/30 rounded-lg bg-yellow-500/10">
                <p className="text-xs text-yellow-500 mb-2 font-mono uppercase">Zone de Debug</p>
                <Button onClick={() => goToNextStep(nextStep)} variant="secondary" className="text-sm">
                    Simuler la réussite (Vers {nextStep})
                </Button>
            </div>
        </div>
    );
};
