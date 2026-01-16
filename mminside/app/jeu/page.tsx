"use client";

import React from 'react';
import { StepId, ALL_STEPS } from '@/types/game';
import { GameProvider, useGameState } from '@/hooks/useGameState';
// import { useSync } from '@/hooks/useSync'; // DELETE OR COMMENT
import TeamSyncButton from '@/components/shared/TeamSyncButton';

// Import des composants d'étape
import RebusContainer from '@/components/01_RebusSecretariat/RebusContainer';
import GeoguesseurContainer from '@/components/02_Geoguesseur/GeoguesseurContainer';
// IntroNolan n'existe pas dans les dossiers
// import IntroNolan from '@/components/03_TestsDeNolan/IntroNolan';
import ShakeGame from '@/components/03_TestsDeNolan_MMIExplorer/ShakeGame';
import ImposteurGame from '@/components/04_TestsDeNolan_Imposteur/ImposteurGame';
import MazeGame from '@/components/05_Hacking_Absurdia/MazeGame';

// --- CHANGEMENT ICI : On importe le nouveau jeu ---
import ShooterGame from '@/components/06_Hacking_JacquotsBots/ShooterGame';

import DateContainer from '@/components/07_PireDateLestideau/DateContainer';
import DevinPoidsContainer from '@/components/08_DevinPoids/DevinPoidsContainer';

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
                // return <IntroNolan />;
                return <div className="text-white text-center p-10">IntroNolan manquante (fichier introuvable)</div>;
            case '03_TestsDeNolan_MMIExplorer':
                return <ShakeGame />;
            case '04_TestsDeNolan_Imposteur':
                return <ImposteurGame />;
            case '03_TestsDeNolan_Poids':
                return <ImposteurGame />;
            case '05_Hacking_Absurdia':
                return <MazeGame />;

            case '06_Hacking_JacquotsBots':
                return (
                    // Test : h-[80vh] force une hauteur de 80% de l'écran.
                    // w-full force la largeur max.
                    <div className="w-full h-[80vh] relative bg-gray-800 rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
                        <ShooterGame />
                    </div>
                );

            case '07_PireDateLestideau':
                return <DateContainer />;
            case '08_DevinPoids':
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
        <div className="relative min-h-screen pb-24 bg-gray-900">
            {/* Ajout d'un padding-top ou centrage si nécessaire pour les autres jeux */}
            <div className="flex flex-col items-center justify-center w-full h-full pt-4 px-2">
                {renderStep()}
            </div>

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