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
    { id: '01_RebusSecretariat', label: "01. Rébus" },
    { id: '02_Geoguesseur', label: "02. Geoguesseur" },
    { id: '03_TestsDeNolan_MMIExplorer', label: "03. MMI Explorer" },
    { id: '04_TestsDeNolan_Imposteur', label: "04. Imposteur" },
    { id: '05_Hacking_Absurdia', label: "05. Absurdia" },
    { id: '06_Hacking_JacquotsBots', label: "06. Jacquots Bots" },
    { id: '07_PireDateLestideau', label: "07. Le Pire Date" },
    { id: '08_DevinPoids', label: "08. Le Juste Poids" },
];

export default function ListMissionHistory({ currentStep = 't0_1' }: ListMissionHistoryProps) {
    const currentIndex = ALL_STEPS.indexOf(currentStep);

    const getStatus = (missionStepId: string) => {
        const missionIndex = ALL_STEPS.indexOf(missionStepId as StepId);

        if (currentIndex < missionIndex) return 'red';
        if (currentStep === missionStepId) return 'orange';
        if (missionStepId.startsWith('03')) {
            if (currentStep.startsWith('03')) return 'orange';
            const lastNolanIndex = ALL_STEPS.indexOf('03_TestsDeNolan_Poids'); // Attention, vérifier si c'est bien la dernière étape de ce bloc dans gameTimeline
            if (currentIndex > lastNolanIndex) return 'green';
        }

        if (currentIndex > missionIndex) return 'green';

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
