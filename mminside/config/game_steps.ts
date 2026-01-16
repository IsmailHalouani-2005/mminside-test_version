// mminside/config/game_steps.ts

export const STEPS = [
    // 1. Découverte virement + Rébus
    {
        id: 1,
        code: '01_RebusSecretariat',
        label: 'Le Rébus du Secrétariat'
    },
    // 2. Secrétariat : Geoguesseur (2 steps : recherche + code commun)
    {
        id: 2,
        code: '02_Geoguesseur',
        label: 'GeoGuessr MMI'
    },
    // 3. Nolan : MMI Explorer (3 steps : Secouer, etc.)
    {
        id: 3,
        code: '03_TestsDeNolan_MMIExplorer',
        label: 'MMI Explorer (Nolan)'
    },
    // 4. Nolan : Test Photo (3 steps : Caméra, Gyroscope, Règle tiers)
    {
        id: 4,
        code: '04_TestsDeNolan_Photo', // Changé pour coller au narratif
        label: 'Tests Photo (Nolan)'
    },
    // 5. Nolan : Devine le Poids (1 step)
    {
        id: 5,
        code: '05_DevinPoids',
        label: 'Devine le Poids (Nolan)'
    },
    // 6. Infiltration Lestideau (3 steps / 3 jeux)
    {
        id: 6,
        code: '06_Hacking_JacquotsBots', // Ou autre nom selon tes composants
        label: 'Infiltration Réseau'
    },
    // 7. Pire Date avec Lestideau (3 steps : Quizz)
    {
        id: 7,
        code: '07_PireDateLestideau',
        label: 'Le Rendez-vous (Lestideau)'
    },
    // Fin
    {
        id: 8,
        code: 'FIN',
        label: 'Fin'
    }
] as const;

export type GameStepCode = typeof STEPS[number]['code'];
