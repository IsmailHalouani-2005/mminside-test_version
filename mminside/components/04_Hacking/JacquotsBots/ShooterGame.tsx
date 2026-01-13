"use client";

import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';
import { Button } from '@/components/shared/Button';

export default function ShooterGame() {
    const { goToNextStep } = useGameState();

    return (
        <DebugWrapper title="04.2 Jacquots Bots (WIP)" nextStep="05_PireDateLestideau">
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-6 bg-black text-white rounded-xl border border-gray-800">
                <h2 className="text-3xl font-bold mb-4">👾 Face Raiders</h2>
                <p className="text-gray-400 mb-8 max-w-md">
                    Le module de sécurité est en cours de maintenance.
                    <br />
                    <em>(Bug détecté, en attente de fix)</em>
                </p>

                <div className="p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg mb-8">
                    <p className="text-yellow-500 text-sm">
                        ⚠️ Bypass de sécurité temporaire activé.
                    </p>
                </div>

                <Button
                    onClick={() => goToNextStep('05_PireDateLestideau')}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                    Passer cette étape ➡️
                </Button>
            </div>
        </DebugWrapper>
    );
}
