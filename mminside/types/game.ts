// --- SINGLE SOURCE OF TRUTH ---
// On définit la liste des étapes ici. C'est le seul endroit à modifier.
export const ALL_STEPS = [
    '01_RebusSecretariat',
    '02_Geoguesseur',
    '03_TestsDeNolan_Intro',
    '03_TestsDeNolan_MMIExplorer', // 3.1
    '03_TestsDeNolan_Imposteur',   // 3.2 Part 1
    '03_TestsDeNolan_Poids',       // 3.2 Part 2
    '04_Hacking_Absurdia',         // 4.1
    '04_Hacking_JacquotsBots',     // 4.2
    '05_PireDateLestideau',
    '06_DevinPoids',
    'FIN'
] as const; // "as const" verrouille le tableau en lecture seule pour TypeScript

// On génère le type automatiquement à partir du tableau
export type StepId = typeof ALL_STEPS[number];

// --- AUTRES TYPES ---

export interface GameState {
    currentStep: StepId;
    teamScore: number;
    isPaused: boolean;
}

export type PlayerStatus = 'WAITING' | 'PLAYING' | 'FINISHED';

// Interface pour la réponse API PHP
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface SyncData {
    shouldMoveToStep?: StepId;
    teamStatus?: 'OK' | 'LOCKED';
}
