"use client";

import React from 'react';
import { StepId, ALL_STEPS } from '@/types/game';
import { GameProvider, useGameState } from '@/hooks/useGameState';
// import { useSync } from '@/hooks/useSync'; // DELETE OR COMMENT
import TeamSyncButton from '@/components/shared/TeamSyncButton';
import SimulationMenu from '@/components/shared/SimulationMenu';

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
                return <DevinPoidsContainer />;
            case '04_Hacking_Absurdia':
                return <MazeGame />;
            case '04_Hacking_JacquotsBots':
                return <ShooterGame />;
            case '05_PireDateLestideau':
                return <DateContainer />;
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
            <SimulationMenu />

            {renderStep()}

            <TeamSyncButton />

            {/* BARRE DE DEBUG FLOTTANTE (TOP RIGHT) - BURGER MENU */}
            <DebugMenu currentStep={currentStep} goToNextStep={goToNextStep} steps={ALL_STEPS} />
        </div>
    );
}

// Composant interne pour le menu debug (pour gérer l'état d'ouverture)
function DebugMenu({ currentStep, goToNextStep, steps }: { currentStep: StepId, goToNextStep: (s: StepId) => void, steps: readonly StepId[] }) {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col items-end pointer-events-none">
            {/* Bouton Burger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="pointer-events-auto w-10 h-10 bg-gray-900 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-800 transition-colors border border-white/20 mb-2"
            >
                {isOpen ? '✕' : '🛠️'}
            </button>

            {/* Menu Déroulant */}
            {isOpen && (
                <div className="pointer-events-auto bg-gray-900/95 text-white p-2 rounded-lg shadow-2xl backdrop-blur border border-white/10 max-h-[80vh] overflow-y-auto no-scrollbar w-56 animate-in slide-in-from-right-10 fade-in duration-200">
                    <p className="text-[10px] text-gray-400 mb-2 font-mono text-center uppercase tracking-widest border-b border-white/10 pb-1">
                        Debug Nav
                    </p>
                    <div className="flex flex-col gap-1">
                        {steps.map((step) => (
                            <button
                                key={step}
                                onClick={() => {
                                    goToNextStep(step);
                                    setIsOpen(false);
                                }}
                                className={`
                                    w-full text-left px-3 py-2 rounded text-[11px] font-medium transition-all
                                    ${currentStep === step
                                        ? 'bg-blue-600 text-white shadow-md font-bold'
                                        : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'}
                                `}
                            >
                                {step.replace('0', '').replace(/_/g, ' ')}
                            </button>
                        ))}
                    </div>
                </div>
            )}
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
