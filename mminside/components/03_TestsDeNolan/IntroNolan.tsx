import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

export default function IntroNolan() {
    const { goToNextStep } = useGameState();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-900 text-white p-4">
            <h1 className="text-3xl font-bold mb-8">Les Tests de Nolan</h1>
            <div className="space-y-4">
                <Button onClick={() => goToNextStep('03_TestsDeNolan_MMIExplorer')} className="w-full">
                    Commencer MMI Explorer
                </Button>
            </div>
        </div>
    );
}
