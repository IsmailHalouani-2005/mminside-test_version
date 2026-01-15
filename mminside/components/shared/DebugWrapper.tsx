"use client";

import React from 'react';
import { useGameState } from '@/hooks/useGameState';

interface DebugWrapperProps {
    title: string;
    nextStep?: string; // Kept for compatibility but unused for navigation now
    children?: React.ReactNode;
}

export const DebugWrapper: React.FC<DebugWrapperProps> = ({ title, children }) => {
    const { nextStep } = useGameState();

    return (
        <div className="flex flex-col w-full bg-white rounded-custom shadow-custom ring-1 ring-gray-100">
            {/* Header */}
            <div className="bg-newGreen/10 border-b border-newGreen/20 p-4 rounded-t-custom">
                <h2 className="text-title1 text-newGreen font-bold text-center">{title}</h2>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col items-center">
                {children}
            </div>

            {/* Footer / Debug Action */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center rounded-b-custom">
                <button
                    onClick={() => nextStep()}
                    className="text-xs text-gray-400 hover:text-newGreen hover:border-newGreen transition-colors underline"
                >
                    (DEBUG) Passer à la mission suivante
                </button>
            </div>
        </div>
    );
};
