"use client";

import '@/app/globals.css'
import { useState, useEffect } from "react";
import { TempsRestant } from "@/app/Components/TempsRestant";
import { UI_Section } from "@/app/Components/UI_Section";
import { SimpleNav } from "@/app/Components/Layouts/Navbar";
import { GameProvider, useGameState } from "@/hooks/useGameState";
import { StepId } from "@/types/game";

// Narrative
import NarrativeScreen from "@/app/Components/Narrative/NarrativeScreen";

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

// Mapping des narrations d'intro pour chaque étape
const STEP_INTRO_NARRATIVES: Partial<Record<StepId, string>> = {
    '02_Geoguesseur': 'Transition_01_to_02',
    '03_TestsDeNolan_Intro': 'Transition_02_to_03',
};

function PageMissionContent() {
    const { currentStep } = useGameState();
    const [showNarrative, setShowNarrative] = useState(false);
    const [narrativeKey, setNarrativeKey] = useState<string | null>(null);

    useEffect(() => {
        const key = STEP_INTRO_NARRATIVES[currentStep];
        if (key) {
            setNarrativeKey(key);
            setShowNarrative(true);
        } else {
            setShowNarrative(false);
            setNarrativeKey(null);
        }
    }, [currentStep]);

    const handleNarrativeComplete = () => {
        setShowNarrative(false);
    };

    const renderStep = () => {
        switch (currentStep) {
            case '01_RebusSecretariat': return <RebusContainer />;
            case '02_Geoguesseur': return <GeoguesseurContainer />;
            case '03_TestsDeNolan_Intro': return <IntroNolan />;
            case '03_TestsDeNolan_MMIExplorer': return <ShakeGame />;
            case '03_TestsDeNolan_Imposteur': return <ImposteurGame />;
            case '03_TestsDeNolan_Poids': return <PoidsTransition />;
            case '04_Hacking_Absurdia': return <MazeGame />;
            case '04_Hacking_JacquotsBots': return <ShooterGame />;
            case '05_PireDateLestideau': return <DateContainer />;
            case '06_DevinPoids': return <DevinPoidsContainer />;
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
        <div className="flex h-screen w-screen flex-col gap-4 bg-gray-100 px-6 py-4 shadow-custom overflow-hidden">
            
            {/* Header Section (Fixed Height) */}
            <div className="flex flex-col gap-3 shrink-0 mb-2">
                <header className="flex flex-row justify-between items-center">
                    <h1 className="text-title1">MMInside</h1>
                </header>
                <TempsRestant />
            </div>

            {/* Main Content (Takes remaining space) */}
            <div className="flex-1 min-h-0 w-full relative">
                {showNarrative && narrativeKey ? (
                    <NarrativeScreen 
                        narrativeKey={narrativeKey} 
                        onComplete={handleNarrativeComplete} 
                    />
                ) : (
                    <UI_Section>
                        <div className="w-full h-full flex flex-col overflow-y-auto scrollbar-hide">
                            {renderStep()}
                        </div>
                    </UI_Section>
                )}
            </div>

            {/* Navbar (Fixed Height) */}
            <div className="mt-auto shrink-0">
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
