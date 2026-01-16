import { GAME_TIMELINE } from "@/app/data/gameTimeline";

// La liste des étapes est dérivée de GAME_TIMELINE (source unique de vérité)
export const ALL_STEPS = GAME_TIMELINE.map(step => step.id);
export type StepId = string;

// Mapping des StepId vers des ID numériques pour la base de données
// On associe chaque étape au numéro de la mission correspondante.
// Les dialogues précédant une mission appartiennent au niveau de cette mission.
export const STEP_IDS: Record<StepId, number> = (() => {
    const mapping: Record<StepId, number> = {};
    let currentMissionId = 1;

    GAME_TIMELINE.forEach((step) => {
        mapping[step.id] = currentMissionId;
        if (step.type === 'MISSION') {
            currentMissionId++;
        }
    });
    return mapping;
})();

export interface GameState {
    currentStep: StepId;
    teamScore: number;
    isPaused: boolean;
}

export type PlayerStatus = 'WAITING' | 'PLAYING' | 'FINISHED';

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface SyncData {
    shouldMoveToStep?: StepId;
    teamStatus?: 'OK' | 'LOCKED';
}
