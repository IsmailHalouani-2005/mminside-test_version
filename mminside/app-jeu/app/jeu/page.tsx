"use client";

import React from 'react';
import { GameProvider, useGameState } from '@/hooks/useGameState';
import { useSync } from '@/hooks/useSync';

// Import des composants d'étape
import RebusContainer from '@/components/01_RebusSecretariat/RebusContainer';
import GeoguesseurContainer from '@/components/02_Geoguesseur/GeoguesseurContainer';
import IntroNolan from '@/components/03_TestsDeNolan/IntroNolan';
import ShakeGame from '@/components/03_TestsDeNolan/MMIExplorer/ShakeGame';
import ImposteurGame from '@/components/03_TestsDeNolan/QuiEstLimposteur/ImposteurGame';
import MazeGame from '@/components/04_Hacking/Absurdia/MazeGame';
import ShooterGame from '@/components/04_Hacking/JacquotsBots/ShooterGame';
import DateContainer from '@/components/05_PireDateLestideau/DateContainer';

function GameContent() {
    const { currentStep } = useGameState();

    // Active le polling pour la synchro
    useSync();

    // Machine à états : Affiche le composant selon l'étape actuelle
    switch (currentStep) {
        case '01_RebusSecretariat':
            return <RebusContainer />;
        case '02_Geoguesseur':
            return <GeoguesseurContainer />;
        case '03_TestsDeNolan_Intro':
            return <IntroNolan />;
        case '03_TestsDeNolan_MMIExplorer':
            return <ShakeGame />;
        case '03_TestsDeNolan_Imposteur': // Note: Manque 3.2 Part 2 (Poids) pour l'instant dans le mapping simple, on assume Imposteur couvre tout ou transition
            return <ImposteurGame />;
        case '03_TestsDeNolan_Poids':
            return <ImposteurGame />; // TODO: Créer composant Poids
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
}

export default function GamePage() {
    return (
        <GameProvider>
            <GameContent />
        </GameProvider>
    );
}
