import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

export default function IntroNolan() {
    const { goToNextStep } = useGameState();

    return (
        <DebugWrapper title="03. Tests de Nolan" nextStep="03_TestsDeNolan_MMIExplorer">
            <div className="flex flex-col items-center justify-center gap-6 h-full text-center px-4 animate-in fade-in slide-in-from-bottom-8">

                <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm relative">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                        Nolan (BDE)
                    </div>
                    <div className="text-6xl mb-4">🤨</div>
                    <p className="text-gray-800 font-medium text-lg leading-relaxed">
                        "Mouais... Vous êtes les nouveaux ? <br />
                        <span className="italic text-gray-500 text-sm">Il vous scanne du regard avec mépris.</span>
                    </p>
                    <p className="text-gray-600 mt-4 text-sm">
                        Honnêtement, je suis septique. On a eu trop de touristes l'année dernière.
                        Avant de vous aider, je dois m'assurer que vous méritez votre place en MMI."
                    </p>
                </div>

                <Button
                    onClick={() => goToNextStep('03_TestsDeNolan_MMIExplorer')}
                    className="w-full max-w-xs animate-pulse"
                >
                    Prouver notre valeur
                </Button>
            </div>
        </DebugWrapper>
    );
}
