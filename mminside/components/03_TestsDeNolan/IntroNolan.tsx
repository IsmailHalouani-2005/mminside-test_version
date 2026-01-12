import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

export default function IntroNolan() {
    const { goToNextStep } = useGameState();

    return (
        <DebugWrapper title="03. Tests de Nolan" nextStep="03_TestsDeNolan_MMIExplorer">
            <div className="flex flex-col items-center justify-center gap-6 h-full text-center">
                <p className="text-gray-600 text-lg">
                    Vous allez devoir prouver votre valeur à travers une série d'épreuves physiques et mentales.
                </p>
                <div className="p-4 bg-orange-100 rounded-full mb-4">
                    <span className="text-4xl">🏋️</span>
                </div>
                <Button onClick={() => goToNextStep('03_TestsDeNolan_MMIExplorer')} className="w-full max-w-xs">
                    Commencer les épreuves
                </Button>
            </div>
        </DebugWrapper>
    );
}
