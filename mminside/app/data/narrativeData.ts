export type Speaker = 'Narrateur' | 'Secrétaire' | 'M. Lestideau' | 'Bastien' | 'none';

export interface NarrativeSegment {
    id: string;
    speaker: Speaker;
    text: string;
    action?: 'scanner';
}

export const NARRATIVE_DATA: Record<string, NarrativeSegment[]> = {
    'Transition_00_to_01': [
        { id: 't0_1', speaker: 'Narrateur', text: "Bonjour chers élèves, j’ai bien reçu votre mail. La situation semble contraignante, mais je pense pouvoir vous aider." },
        { id: 't0_2', speaker: 'Narrateur', text: "L’objectif sera de vous rendre chez M. Lestideau pour le convaincre de vous reprendre en tant qu’étudiant MMI." },
        { id: 't0_3', speaker: 'Narrateur', text: "Pour ce faire, je vous fournis cette application qui vous sera utiles tout au long de votre périple." },
        { id: 't0_4', speaker: 'Narrateur', text: "Pour discuter avec quelqu’un, appuyer sur “Discuter avec quelqu’un” et posez votre téléphone sur sa carte." },
        { id: 't0_5', speaker: 'Narrateur', text: "Pour scanner un QR Code, appuyez sur “Scanner un code” pour ouvrir la camera, puis visez le QR Code." },
        { id: 't0_6', speaker: 'Narrateur', text: "L’historique des missions vous permet de suivre l’avancement de votre parcours." },
        { id: 't0_7', speaker: 'Narrateur', text: "Bien ! Allons-y !" },
        { id: 't0_8', speaker: 'Narrateur', text: "Commencez avec cette première énigme, elle vous emmenera à votre prochaine étape !" }
    ],
    'Transition_01_to_02': [
        { id: 't1_1', speaker: 'Narrateur', text: "Félicitation ! Rendez vous au secrétariat pour scanner sa carte." },
        { id: 't1_2', speaker: 'Narrateur', text: "Pour ce faire, revenez à l'accueil et appuyez sur \"Discuter avec quelqu'un\" puis posez votre tel sur la carte.", action: 'scanner' },
        { id: 't1_3', speaker: 'Secrétaire', text: "Vous avez bien fait de venir me voir ! Mais je vais avoir besoin de vous." },
        { id: 't1_4', speaker: 'Secrétaire', text: "J'ai besoin de codes spécifiques pour débloquer votre dossier." },
        { id: 't1_5', speaker: 'Secrétaire', text: "Je vais envoyé une image différente à chacun d'entre vous." },
        { id: 't1_6', speaker: 'Secrétaire', text: "Rendez-vous sur place pour débloquer votre mini-jeu et ainsi récupérer votre code." }
    ],
    'Transition_02_to_03': [
        { id: 't2_1', speaker: 'Secrétaire', text: "Ah, excellent ! Bien, à ce que je vois, un autre élève a vécu la même situation l’an passé." },
        { id: 't2_2', speaker: 'Secrétaire', text: "Il s’appelle Bastien, président du BDE MMI. Vous devriez aller le voir, il traine souvent en 237.", action: 'scanner' },
        { id: 't2_3', speaker: 'Bastien', text: "Hmm bonjour ? Vos visages ne me sont pas familier..." },
        { id: 't2_4', speaker: 'Bastien', text: "Avant de vous aider, j’ai besoin de m’assurer que vous faites bien parti de la formation MMI." },
        { id: 't2_5', speaker: 'Bastien', text: "Réussissez ces 3 tests et je verrais comment mieux vous orienter." }
    ],
    'Transition_03_to_04': [
        { id: 't3_1', speaker: 'Bastien', text: "Pas mal... Mais vous pouvez mieux faire, si vous êtes vraiment des nôtres." }
    ],
    'Transition_04_05': [
        { id: 't4_1', speaker: 'Bastien', text: "Ok, vous avez fait fort, bravo. Ils vous reste une dernière mission pour me convaincre..." }
    ],
    'Transition_05_to_06': [
        { id: 't5_1', speaker: 'Bastien', text: "Chapeau, vous m’avez bien convaincu, je neme rappelais pas de vos visages." },
        { id: 't5_2', speaker: 'Bastien', text: "Bien effectivement, j’ai eu le même problème l’an passé. Mais j’ai réussi !" },
        { id: 't5_3', speaker: 'Bastien', text: "Pour commencer, vous allez devoir infiltrer l’ordinateur de M. Lestideau." },
        { id: 't5_4', speaker: 'Bastien', text: "Pour se faire, M. JOCQUOT vous à préparer un virus, qui va vous aider à attaquer le parefeu." },
        { id: 't5_5', speaker: 'Bastien', text: "Détruisez le plus de Face Raiders pour outrepasser la sécurité de l’ordinateur de M. Lestideau." },
        { id: 't5_6', speaker: 'Bastien', text: "Et surtout, bonne chance." }
    ],
    'Transition_06_07': [
        { id: 't6_1', speaker: 'Narrateur', text: "Tout va bien ? Je viens de croiser Bastien dans les escaliers, il a été appelé par le chef du département !" },
        { id: 't6_2', speaker: 'Narrateur', text: "Il m’a dit que vous étiez entrain d’infiltrer l’ordinateur de M. Lestideau." },
        { id: 't6_3', speaker: 'Narrateur', text: "J’avoue que c’est osé comme méthode mais bon, je suppose que vous avez réussi ?" },
        { id: 't6_4', speaker: 'Narrateur', text: "Laissez moi regarder votre travail." },
        { id: 't6_5', speaker: 'Narrateur', text: "Mmmh..." },
        { id: 't6_6', speaker: 'Narrateur', text: "Je vois que vous avez modifier son calendrier pour y placer un rdv. C’est bien joué ça !" },
        { id: 't6_7', speaker: 'Narrateur', text: "Attendez-quoi ?! Vous avez mis un rendez-vous pour dans 2 minutes ?!" },
        { id: 't6_8', speaker: 'Narrateur', text: "Dépêchez-vous de vous rendre au bureau de M. Lestideau ! Vous n’aurez pas beaucoup de temps sinon...", action: 'scanner' },
        { id: 't6_9', speaker: 'M. Lestideau', text: "Bonjour {joueur}, je ne me rappelai pas avoir rendez-vous avec toi." },
        { id: 't6_10', speaker: 'none', text: "Vous échangez avec M. Lestideau pour expliquer votre situation." },
        { id: 't6_11', speaker: 'M. Lestideau', text: "Mmmh je ne sais pas si tu mérites de retrouver ta place en MMI..." },
        { id: 't6_12', speaker: 'M. Lestideau', text: "On va voir si tu me connais bien. Je vais te poser des questions et tu vas y répondre." }
    ],
    'Transition_07_08': [
        { id: 't7_1', speaker: 'M. Lestideau', text: "Mouais pas mal, j’ai vu mieux." },
        { id: 't7_2', speaker: 'M. Lestideau', text: "Bon allez, faisons un autre test. Je vais te montrer des images, tu devras trouver leur poids en mega octet dans un temps imparti. Tes amis pourront t’aider." }
    ],
    'Transition_08_09': [
        { id: 't8_1', speaker: 'M. Lestideau', text: "Bon, tu as sû prouver que tu étais digne d’un étudiant MMI." },
        { id: 't8_2', speaker: 'M. Lestideau', text: "Je reconnais avoir fait une erreur en te retirant de ce parcours." },
        { id: 't8_3', speaker: 'M. Lestideau', text: "Félicitations pour ton retour en MMI, et à tes 3 amis qui t’ont aider." },
        { id: 't8_4', speaker: 'M. Lestideau', text: "Rendez vous en Amphi 007, un collègue vous fera signer votre contrat de réadmission." },
        { id: 't8_5', speaker: 'none', text: "Rendez vous en Amphi 007" }
    ]
};