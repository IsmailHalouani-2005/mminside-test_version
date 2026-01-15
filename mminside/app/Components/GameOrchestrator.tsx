"use client";

import React from 'react';
import { useGameState } from '@/hooks/useGameState';
import { GAME_TIMELINE } from '@/app/data/gameTimeline';
import NarrativeScreen from '@/app/Components/Narrative/NarrativeScreen';

// Game Components
import RebusContainer from "@/components/01_RebusSecretariat/RebusContainer";
import GeoguesseurContainer from "@/components/02_Geoguesseur/GeoguesseurContainer";
import ShakeGame from "@/components/03_TestsDeNolan_MMIExplorer/ShakeGame";
import ImposteurGame from "@/components/04_TestsDeNolan_Imposteur/ImposteurGame";
import MazeGame from "@/components/05_Hacking_Absurdia/MazeGame";
import ShooterGame from "@/components/06_Hacking_JacquotsBots/ShooterGame";
import DateContainer from "@/components/07_PireDateLestideau/DateContainer";
import DevinPoidsContainer from "@/components/08_DevinPoids/DevinPoidsContainer";

export default function GameOrchestrator() {
    const { currentStep } = useGameState();

    const currentIndex = GAME_TIMELINE.findIndex(step => step.id === currentStep);
    const currentStepData = GAME_TIMELINE[currentIndex];

    // 2. Calculer l'ID de l'étape suivante (pour le bouton "Suivant" des dialogues)
    const nextStepData = GAME_TIMELINE[currentIndex + 1];
    const nextStepId = nextStepData ? nextStepData.id : 'FIN';
    
    // Vérifier si la prochaine étape est une mission (pour afficher "Continuer" au lieu de "Suivant")
    const isLastDialogue = nextStepData && nextStepData.type === 'MISSION';

    if (!currentStepData) {
        return <div>Chargement ou Erreur: Étape non trouvée ({currentStep})</div>;
    }

    // 3. Affichage conditionnel selon le TYPE
    if (currentStepData.type === 'DIALOGUE') {
        return (
            <NarrativeScreen
                stepData={currentStepData}
                nextStepId={nextStepId}
                isLastDialogue={isLastDialogue}
            />
        );
    }

    if (currentStepData.type === 'MISSION') {
        switch (currentStepData.missionId) {
            case 'RebusSecretariat':
                return <RebusContainer />;
            
            case 'Geoguesseur':
                return <GeoguesseurContainer />;

            case 'TestsDeNolan_MMIExplorer':
                return <ShakeGame />;

            case 'TestsDeNolan_Imposteur':
                return <ImposteurGame />;

            case 'Hacking_Absurdia':
                return <MazeGame />;

            case 'Hacking_JacquotsBots':
                return <ShooterGame />;

            case 'PireDateLestideau':
                return <DateContainer />;

            case 'DevinePoids':
                return <DevinPoidsContainer />;
            
            default:
                return <div>Mission inconnue : {currentStepData.missionId}</div>;
        }
    }

    return <div>Type étape inconnu</div>;
}
