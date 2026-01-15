import { GAME_TIMELINE } from "@/app/data/gameTimeline";
export const ALL_STEPS = GAME_TIMELINE.map(step => step.id);
export type StepId = string;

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
