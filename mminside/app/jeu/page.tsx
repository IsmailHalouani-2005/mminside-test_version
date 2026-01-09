"use client";

import React from 'react';
import { StepId, ALL_STEPS } from '@/types/game';
import { GameProvider, useGameState } from '@/hooks/useGameState';
// import { useSync } from '@/hooks/useSync'; // DELETE OR COMMENT
import TeamSyncButton from '@/components/shared/TeamSyncButton';

// Import des composants d'étape
import RebusContainer from '@/components/01_RebusSecretariat/RebusContainer';
import GeoguesseurContainer from '@/components/02_Geoguesseur/GeoguesseurContainer';
import IntroNolan from '@/components/03_TestsDeNolan/IntroNolan';
import ShakeGame from '@/components/03_TestsDeNolan/MMIExplorer/ShakeGame';
import ImposteurGame from '@/components/03_TestsDeNolan/QuiEstLimposteur/ImposteurGame';
import MazeGame from '@/components/04_Hacking/Absurdia/MazeGame';
import ShooterGame from '@/components/04_Hacking/JacquotsBots/ShooterGame';
import DateContainer from '@/components/05_PireDateLestideau/DateContainer';
import DevinPoidsContainer from '@/components/06_DevinPoids/DevinPoidsContainer';

function GameContent() {
    const { currentStep, goToNextStep } = useGameState();

    // Active le polling pour la synchro
    // useSync(); // Remplacé par TeamSyncButton manuel


    const renderStep = () => {
        switch (currentStep) {
            case '01_RebusSecretariat':
                return <RebusContainer />;
            case '02_Geoguesseur':
                return <GeoguesseurContainer />;
            case '03_TestsDeNolan_Intro':
                return <IntroNolan />;
            case '03_TestsDeNolan_MMIExplorer':
                return <ShakeGame />;
            case '03_TestsDeNolan_Imposteur':
                return <ImposteurGame />;
            case '03_TestsDeNolan_Poids':
                return <ImposteurGame />;
            case '04_Hacking_Absurdia':
                return <MazeGame />;
            case '04_Hacking_JacquotsBots':
                return <ShooterGame />;
            case '05_PireDateLestideau':
                return <DateContainer />;
            case '06_DevinPoids':
                return <DevinPoidsContainer />;
            case 'FIN':
                return (
                    <div className="flex flex-col items-center justify-center min-h-screen bg-green-900 text-white">
                        <h1 className="text-4xl font-bold">🎉 FIN DU JEU ! 🎉</h1>
                        <p className="mt-4">Bravo à toute l'équipe !</p>
                    </div>
                );
            default:
                return <div>Étape inconnue: {currentStep}</div>;
        }
    };

    return (
        <div className="relative min-h-screen pb-24">
            {renderStep()}

            <TeamSyncButton />

            {/* BARRE DE DEBUG FLOTTANTE */}
            <div className="fixed bottom-0 left-0 w-full bg-gray-900/95 border-t border-gray-700 p-2 z-50 shadow-2xl backdrop-blur">
                <p className="text-[10px] text-gray-400 mb-1 font-mono text-center uppercase tracking-widest">
                    Navigation de Debug (Développeur)
                </p>
                <div className="flex gap-2 overflow-x-auto pb-2 px-2 no-scrollbar">
                    {ALL_STEPS.map((step) => (
                        <button
                            key={step}
                            onClick={() => goToNextStep(step)}
                            className={`
                                flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all
                                ${currentStep === step
                                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'}
                            `}
                        >
                            {step.replace('0', '').replace('_', ' ')}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function GamePage() {
    return (
        <GameProvider>
            <GameContent />
        </GameProvider>
    );
}
