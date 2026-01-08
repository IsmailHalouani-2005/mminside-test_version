export type StepId =
    | '01_RebusSecretariat'
    | '02_Geoguesseur'
    | '03_TestsDeNolan_Intro'
    | '03_TestsDeNolan_MMIExplorer' // 3.1
    | '03_TestsDeNolan_Imposteur'   // 3.2 Part 1
    | '03_TestsDeNolan_Poids'       // 3.2 Part 2
    | '04_Hacking_Absurdia'         // 4.1
    | '04_Hacking_JacquotsBots'     // 4.2
    | '05_PireDateLestideau'
    | 'FIN';

export interface GameState {
    currentStep: StepId;
    teamScore: number;
    isPaused: boolean;
    // Ajoute d'autres états globaux ici si nécessaire
}

export type PlayerStatus = 'WAITING' | 'PLAYING' | 'FINISHED';

// Interface pour la réponse API PHP (structure attendue)
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface SyncData {
    shouldMoveToStep?: StepId; // Si le serveur dit "tout le monde a fini, passez à la suite"
    teamStatus?: 'OK' | 'LOCKED';
}
