import { Speaker } from './narrativeData';

export type StepType = 'DIALOGUE' | 'MISSION';

export interface GameStep {
    id: string;
    type: StepType;
    speaker?: Speaker;
    text?: string;
    action?: 'scanner';
    codeScanner?: string; // Code attendu lors du scan
    missionId?: string;
}

export const GAME_TIMELINE: GameStep[] = [
    // --- INTRODUCTION ---
    { id: 't0_1', type: 'DIALOGUE', speaker: 'Narrateur', text: "Bonjour chers élèves, j’ai bien reçu votre mail. La situation semble contraignante." },
    { id: 't0_2', type: 'DIALOGUE', speaker: 'Narrateur', text: "L’objectif sera de vous rendre chez M. Lestideau pour le convaincre." },
    { id: 't0_3', type: 'DIALOGUE', speaker: 'Narrateur', text: "Pour ce faire, je vous fournis cette application." },
    { id: 't0_4', type: 'DIALOGUE', speaker: 'Narrateur', text: "Pour discuter avec quelqu’un, appuyer sur “Discuter avec quelqu’un”." },
    { id: 't0_5', type: 'DIALOGUE', speaker: 'Narrateur', text: "Pour scanner un QR Code, appuyez sur “Scanner un code”." },
    { id: 't0_6', type: 'DIALOGUE', speaker: 'Narrateur', text: "L’historique des missions vous permet de suivre l’avancement." },
    { id: 't0_7', type: 'DIALOGUE', speaker: 'Narrateur', text: "Bien ! Allons-y !" },
    { id: 't0_8', type: 'DIALOGUE', speaker: 'Narrateur', text: "Commencez avec cette première énigme, elle vous emmenera à votre prochaine étape !" },

    // --- MISSION 1 ---
    { id: '01_RebusSecretariat', type: 'MISSION', missionId: 'RebusSecretariat' },

    // --- TRANSITION 1 -> 2 ---
    { id: 't1_1', type: 'DIALOGUE', speaker: 'Narrateur', text: "Félicitation ! Rendez-vous au <b>secrétariat</b> pour scanner sa carte." },
    { id: 't1_2', type: 'DIALOGUE', speaker: 'Narrateur', text: "Revenez à l'accueil et appuyez sur \"<b>Discuter avec quelqu'un</b>\".", action: 'scanner', codeScanner: 'secretariat' },
    { id: 't1_3', type: 'DIALOGUE', speaker: 'Secrétaire', text: "Vous avez bien fait de venir me voir ! Mais je vais avoir besoin de vous." },
    { id: 't1_4', type: 'DIALOGUE', speaker: 'Secrétaire', text: "J'ai besoin de codes spécifiques pour débloquer votre dossier." },
    { id: 't1_5', type: 'DIALOGUE', speaker: 'Secrétaire', text: "Je vais envoyé une image différente à chacun d'entre vous." },
    { id: 't1_6', type: 'DIALOGUE', speaker: 'Secrétaire', text: "Rendez-vous sur place pour débloquer votre mini-jeu et ainsi récupérer votre code." },

    // --- MISSION 2 ---
    { id: '02_Geoguesseur', type: 'MISSION', missionId: 'Geoguesseur' },

    // --- TRANSITION 2 -> 3 ---
    { id: 't2_1', type: 'DIALOGUE', speaker: 'Secrétaire', text: "Ah, excellent ! Bien, à ce que je vois, un autre élève a vécu la même situation l’an passé." },
    { id: 't2_2', type: 'DIALOGUE', speaker: 'Secrétaire', text: "Il s’appelle Bastien. Vous devriez aller le voir, il traine souvent en 237.", action: 'scanner', codeScanner: 'bastien' },
    { id: 't2_3', type: 'DIALOGUE', speaker: 'Bastien', text: "Hmm bonjour ? Vos visages ne me sont pas familier..." },
    { id: 't2_4', type: 'DIALOGUE', speaker: 'Bastien', text: "Avant de vous aider, j’ai besoin de m’assurer que vous faites bien parti de la formation MMI." },
    { id: 't2_5', type: 'DIALOGUE', speaker: 'Bastien', text: "Réussissez ces 3 tests et je verrais comment mieux vous orienter." },

    // --- MISSION 3 ---
    { id: '03_TestsDeNolan_Intro', type: 'MISSION', missionId: 'TestsDeNolan_Intro' },
    { id: '03_TestsDeNolan_MMIExplorer', type: 'MISSION', missionId: 'TestsDeNolan_MMIExplorer' },
    { id: '03_TestsDeNolan_Imposteur', type: 'MISSION', missionId: 'TestsDeNolan_Imposteur' },
    { id: '03_TestsDeNolan_Poids', type: 'MISSION', missionId: 'TestsDeNolan_Poids' },

    // --- TRANSITION 3 -> 4 ---
    { id: 't3_1', type: 'DIALOGUE', speaker: 'Bastien', text: "Pas mal... Mais vous pouvez mieux faire, si vous êtes vraiment des nôtres." },

    // --- MISSION 4 ---
    { id: '04_Hacking_Absurdia', type: 'MISSION', missionId: 'Hacking_Absurdia' },
    { id: '04_Hacking_JacquotsBots', type: 'MISSION', missionId: 'Hacking_JacquotsBots' },

    // --- TRANSITION 4 -> 5 ---
    { id: 't4_1', type: 'DIALOGUE', speaker: 'Bastien', text: "Ok, vous avez fait fort, bravo. Ils vous reste une dernière mission pour me convaincre..." },

    // --- MISSION 5 ---
    { id: '05_PireDateLestideau', type: 'MISSION', missionId: 'PireDateLestideau' },

    // --- TRANSITION 5 -> 6 ---
    { id: 't5_1', type: 'DIALOGUE', speaker: 'Bastien', text: "Chapeau, vous m’avez bien convaincu." },
    { id: 't5_2', type: 'DIALOGUE', speaker: 'Bastien', text: "Bien effectivement, j’ai eu le même problème l’an passé. Mais j’ai réussi !" },
    { id: 't5_3', type: 'DIALOGUE', speaker: 'Bastien', text: "Pour commencer, vous allez devoir infiltrer l’ordinateur de M. Lestideau." },
    { id: 't5_4', type: 'DIALOGUE', speaker: 'Bastien', text: "Pour se faire, M. JOCQUOT vous à préparer un virus, qui va vous aider à attaquer le parefeu." },
    { id: 't5_5', type: 'DIALOGUE', speaker: 'Bastien', text: "Détruisez le plus de Face Raiders pour outrepasser la sécurité de l’ordinateur de M. Lestideau." },
    { id: 't5_6', type: 'DIALOGUE', speaker: 'Bastien', text: "Et surtout, bonne chance." },

    // --- TRANSITION 6 -> 7 ---
    { id: 't6_1', type: 'DIALOGUE', speaker: 'Narrateur', text: "Tout va bien ? Je viens de croiser Bastien dans les escaliers, il a été appelé par le chef du département !" },
    { id: 't6_2', type: 'DIALOGUE', speaker: 'Narrateur', text: "Il m’a dit que vous étiez entrain d’infiltrer l’ordinateur de M. Lestideau." },
    { id: 't6_3', type: 'DIALOGUE', speaker: 'Narrateur', text: "J’avoue que c’est osé comme méthode mais bon, je suppose que vous avez réussi ?" },
    { id: 't6_4', type: 'DIALOGUE', speaker: 'Narrateur', text: "Laissez moi regarder votre travail." },
    { id: 't6_5', type: 'DIALOGUE', speaker: 'Narrateur', text: "Mmmh..." },
    { id: 't6_6', type: 'DIALOGUE', speaker: 'Narrateur', text: "Je vois que vous avez modifier son calendrier pour y placer un rdv. C’est bien joué ça !" },
    { id: 't6_7', type: 'DIALOGUE', speaker: 'Narrateur', text: "Attendez-quoi ?! Vous avez mis un rendez-vous pour dans 2 minutes ?!" },
    { id: 't6_8', type: 'DIALOGUE', speaker: 'Narrateur', text: "Dépêchez-vous de vous rendre au bureau de M. Lestideau ! Vous n’aurez pas beaucoup de temps sinon...", action: 'scanner', codeScanner: 'lestideau' },
    { id: 't6_9', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Bonjour {joueur}, je ne me rappelai pas avoir rendez-vous avec toi." },
    { id: 't6_10', type: 'DIALOGUE', speaker: 'none', text: "Vous échangez avec M. Lestideau pour expliquer votre situation." },
    { id: 't6_11', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Mmmh je ne sais pas si tu mérites de retrouver ta place en MMI..." },
    { id: 't6_12', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "On va voir si tu me connais bien. Je vais te poser des questions et tu vas y répondre." },

    // --- MISSION 6 ---
    { id: '06_DevinPoids', type: 'MISSION', missionId: 'DevinPoids' },

    // --- TRANSITION 7 -> 8 ---
    { id: 't7_1', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Mouais pas mal, j’ai vu mieux." },
    { id: 't7_2', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Bon allez, faisons un autre test. Je vais te montrer des images, tu devras trouver leur poids en mega octet dans un temps imparti. Tes amis pourront t’aider." },

    // --- TRANSITION 8 -> 9 ---
    { id: 't8_1', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Bon, tu as sû prouver que tu étais digne d’un étudiant MMI." },
    { id: 't8_2', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Je reconnais avoir fait une erreur en te retirant de ce parcours." },
    { id: 't8_3', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Félicitations pour ton retour en MMI, et à tes 3 amis qui t’ont aider." },
    { id: 't8_4', type: 'DIALOGUE', speaker: 'M. Lestideau', text: "Rendez vous en Amphi 007, un collègue vous fera signer votre contrat de réadmission." },
    { id: 't8_5', type: 'DIALOGUE', speaker: 'none', text: "Rendez vous en Amphi 007" },

    // --- FIN ---
    { id: 'FIN', type: 'DIALOGUE', speaker: 'Narrateur', text: "Félicitations ! Vous avez terminé toutes les missions." }
];
