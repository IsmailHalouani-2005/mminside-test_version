export type Speaker = 'Narrateur' | 'Secrétaire' | 'M. Lestideau' | 'Bastien' | 'none';

export interface NarrativeSegment {
    id: string;
    speaker: Speaker;
    text: string;
}

export const NARRATIVE_DATA: Record<string, NarrativeSegment[]> = {
    'Transition_01_to_02': [
        {
            id: 't1_1',
            speaker: 'Secrétaire',
            text: "Félicitations ! Vous avez brillamment résolu ce rébus. Je savais que vous aviez du potentiel."
        },
        {
            id: 't1_2',
            speaker: 'Narrateur',
            text: "La secrétaire vous tend un dossier confidentiel. Il semble indiquer une localisation précise."
        },
        {
            id: 't1_3',
            speaker: 'none',
            text: "Rendez-vous au point indiqué pour la prochaine épreuve."
        }
    ],
    'Transition_02_to_03': [
        {
            id: 't2_1',
            speaker: 'M. Lestideau',
            text: "Ah, vous voilà enfin. J'attendais de voir si vous étiez capables de trouver votre chemin."
        },
        {
            id: 't2_2',
            speaker: 'Bastien',
            text: "C'était pas si dur, on a juste suivi le GPS..."
        },
        {
            id: 't2_3',
            speaker: 'M. Lestideau',
            text: "Le silence ! Passons aux choses sérieuses. Nolan vous attend pour une batterie de tests."
        }
    ]
};