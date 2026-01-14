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

// Mapping des StepId vers des ID numériques pour la base de données
export const STEP_IDS: Record<StepId, number> = {
    '01_RebusSecretariat': 1,
    '02_Geoguesseur': 2,
    '03_TestsDeNolan_Intro': 3,
    '03_TestsDeNolan_MMIExplorer': 4,
    '03_TestsDeNolan_Imposteur': 5,
    '03_TestsDeNolan_Poids': 6,
    '04_Hacking_Absurdia': 7,
    '04_Hacking_JacquotsBots': 8,
    '05_PireDateLestideau': 9,
    '06_DevinPoids': 10,
    'FIN': 11
};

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
