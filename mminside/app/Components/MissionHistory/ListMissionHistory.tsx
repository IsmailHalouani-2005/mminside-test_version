"use client";

import '@/app/globals.css'
import { StatusRow } from "@/app/Components/MissionHistory/MissionHistoryStatusRow";
import { ALL_STEPS, StepId } from "@/types/game";

interface ListMissionHistoryProps {
    currentStep?: StepId;
}

// Mapping des étapes vers un libellé lisible
// On associe un StepId (ou un groupe de StepId) à une ligne d'historique
const MISSIONS = [
    { id: '01_RebusSecretariat', label: "01. Rébus du Secrétariat" },
    { id: '02_Geoguesseur', label: "02. Localisation (Geoguesseur)" },
    { id: '03_TestsDeNolan_Intro', label: "03. Tests de Nolan" },
    // On pourrait détailler les sous-étapes de Nolan si on veut, 
    // mais pour l'instant on garde "Tests de Nolan" pour le bloc 03 ? 
    // Le StepId '03_TestsDeNolan_Intro' marque le début de ce bloc.
    // Pour simplifier, on va lister les étapes principales.
    { id: '04_Hacking_Absurdia', label: "04. Hacking Protocol" },
    { id: '05_PireDateLestideau', label: "05. Le Date de Lestideau" },
    { id: '06_DevinPoids', label: "06. Le Juste Poids" },
];

export default function ListMissionHistory({ currentStep = '01_RebusSecretariat' }: ListMissionHistoryProps) {

    // Trouver l'index de l'étape courante dans ALL_STEPS
    const currentIndex = ALL_STEPS.indexOf(currentStep);

    // Helper pour déterminer le statut d'une mission
    const getStatus = (missionStepId: string) => {
        // Trouver l'index de cette mission dans la liste globale
        // Attention: certaines missions ont plusieurs sous-étapes.
        // On va dire que si on a dépassé l'étape de début de la mission, elle est faite ?
        // Simplification : On compare juste les index dans ALL_STEPS.

        const missionIndex = ALL_STEPS.indexOf(missionStepId as StepId);

        if (missionIndex < currentIndex) return 'green';
        if (missionIndex === currentIndex) return 'orange';

        // Cas particulier : Si on est dans une sous-étape (ex: 3.1), l'étape "03" doit être orange (en cours)
        // Si currentStep est 03_TestsDeNolan_MMIExplorer (index X) et mission est 03_TestsDeNolan_Intro (index Y < X)
        // Alors Intro est "passée" (green) ? 
        // L'utilisateur veut voir l'avancement "général".
        // Si je suis à 3.1, la ligne "Tests de Nolan" (qui commence à 3.0) devrait être Orange.

        // Amélioration : On regarde si on est dans le "chapitre".
        // On va dire que c'est Orange si : missionIndex <= currentIndex < missionNextIndex
        // Mais c'est compliqué sans structure hiérarchique.

        // Approche simple "Checkpoints" :
        // Si l'index courant est supérieur à l'index de la mission -> Green
        // Si c'est égal -> Orange
        // Sinon -> Red

        // Gestion fine des "chapitres" (Nolan et Hacking ont plusieurs sous étapes)
        if (missionStepId.startsWith('03')) {
            if (currentStep.startsWith('03')) return 'orange';
            const firstNolanIndex = ALL_STEPS.indexOf('03_TestsDeNolan_Intro');
            const lastNolanIndex = ALL_STEPS.indexOf('03_TestsDeNolan_Poids');
            if (currentIndex > lastNolanIndex) return 'green';
            if (currentIndex < firstNolanIndex) return 'red';
        }

        if (missionStepId.startsWith('04')) {
            if (currentStep.startsWith('04')) return 'orange';
            const firstHackIndex = ALL_STEPS.indexOf('04_Hacking_Absurdia');
            const lastHackIndex = ALL_STEPS.indexOf('04_Hacking_JacquotsBots');
            if (currentIndex > lastHackIndex) return 'green';
            if (currentIndex < firstHackIndex) return 'red';
        }

        if (missionIndex < currentIndex) return 'green';
        if (missionIndex === currentIndex) return 'orange';

        return 'red';
    };

    return (
        <div className="flex flex-col w-full h-full overflow-hidden">
            <h1 className="text-title1 p-4 border-b border-gray-200">Historique des missions</h1>
            <div className="flex flex-col gap-1 flex-1 overflow-y-auto">
                {MISSIONS.map((mission) => (
                    <StatusRow
                        key={mission.id}
                        text={mission.label}
                        status={getStatus(mission.id)}
                    />
                ))}
            </div>
        </div>
    );
}