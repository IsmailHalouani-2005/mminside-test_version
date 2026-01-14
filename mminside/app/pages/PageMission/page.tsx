"use client";

import '@/app/globals.css'
import { TempsRestant } from "@/app/Components/TempsRestant";
import { UI_Section } from "@/app/Components/UI_Section";
import { SimpleNav } from "@/app/Components/Layouts/Navbar";
import { GameProvider, useGameState } from "@/hooks/useGameState";

// Game Components
import RebusContainer from "@/components/01_RebusSecretariat/RebusContainer";
import GeoguesseurContainer from "@/components/02_Geoguesseur/GeoguesseurContainer";
import IntroNolan from "@/components/03_TestsDeNolan/IntroNolan";
import ShakeGame from "@/components/03_TestsDeNolan/MMIExplorer/ShakeGame";
import ImposteurGame from "@/components/03_TestsDeNolan/QuiEstLimposteur/ImposteurGame";
import PoidsTransition from "@/components/03_TestsDeNolan/PoidsTransition";
import MazeGame from "@/components/04_Hacking/Absurdia/MazeGame";
import ShooterGame from "@/components/04_Hacking/JacquotsBots/ShooterGame";
import DateContainer from "@/components/05_PireDateLestideau/DateContainer";
import DevinPoidsContainer from "@/components/06_DevinPoids/DevinPoidsContainer";

function PageMissionContent() {
    const { currentStep } = useGameState();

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
                return <PoidsTransition />;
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
                    <div className="flex flex-col items-center justify-center h-full text-center p-4">
                        <h1 className="text-2xl font-bold text-newGreen mb-2">🎉 Bravo !</h1>
                        <p>Vous avez terminé toutes les missions.</p>
                    </div>
                );
            default:
                return (
                    <div className="flex items-center justify-center h-full">
                        <p>Étape inconnue : {currentStep}</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex h-screen w-screen flex-col bg-gray-100 px-6 py-4 shadow-custom overflow-hidden">
            {/* Scrollable Content */}
            <div className="flex-1 flex flex-col gap-3 overflow-y-auto pb-4 scrollbar-hide">
                <header className="flex flex-row justify-between shrink-0">
                    <h1 className="text-title1">MMInside</h1>
                </header>
                <div className="shrink-0">
                    <TempsRestant />
                </div>

                <h2 className="text-lg font-bold shrink-0">Mission en cours</h2>

                {/* Game Container */}
                <div className="w-full shrink-0">
                    <UI_Section>
                        <div className="w-full flex flex-col">
                            {renderStep()}
                        </div>
                    </UI_Section>
                </div>
            </div>

            {/* Fixed Navbar */}
            <div className="mt-auto pt-4 shrink-0">
                <SimpleNav />
            </div>
        </div>
    );
}

export default function PageMission() {
    return (
        <GameProvider>
            <PageMissionContent />
        </GameProvider>
    );
}
