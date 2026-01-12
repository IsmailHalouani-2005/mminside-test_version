"use client";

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
        <div className="flex flex-col w-full bg-white rounded-custom shadow-custom ring-1 ring-gray-100">
            {/* Header */}
            <div className="bg-newGreen/10 border-b border-newGreen/20 p-4 rounded-t-custom">
                <h2 className="text-title1 text-newGreen font-bold text-center">{title}</h2>
            </div>

            {/* Content - No scroll here, expands naturally */}
            <div className="p-6 flex flex-col items-center">
                {children}
            </div>

            {/* Footer / Debug Action */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center rounded-b-custom">
                <Button
                    onClick={() => goToNextStep(nextStep)}
                    variant="outline"
                    className="text-xs text-gray-400 hover:text-newGreen hover:border-newGreen transition-colors"
                >
                    PASSER L'ÉPREUVE (DEBUG)
                </Button>
            </div>
        </div>
    );
};
