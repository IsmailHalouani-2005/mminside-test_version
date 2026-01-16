const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://bs5d.23.gremmi.fr/backend/api";

// 1. On définit la forme de la réponse que renvoie ton PHP
export interface ApiResponse<T = any> {
    status: boolean;
    data: T;
    msg: string;
}

// 2. On définit la forme d'un Jeu (Optionnel mais pratique)
export interface Jeu {
    id: number;
    nom: string;
}

export interface Equipe {
    id: number;
    nom: string;
    gamemaster: number;
    code: string;
}

export interface Joueur {
    id: number;
    nom: string;
}
/* Fonctions optionnels */
export function generateGroupCode(length = 4) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}
/**
 * Fonction générique pour appeler l'API
 * endpoint: string -> car c'est une url
 * options: RequestInit -> c'est le type standard de TS pour les options de fetch
 */
async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_URL}/${endpoint}`;
    console.log(`[API Call] ${url}`); // DEBUG

    try {
        const res = await fetch(url, {
            ...options,
            cache: 'no-store',
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error(`[API Error] ${res.status} ${res.statusText}: ${errorText}`);

            try {
                const jsonError = JSON.parse(errorText);
                if (jsonError.msg) {
                    throw new Error(jsonError.msg);
                }
            } catch (e) {
                // Ignore parse error, fallback to generic
            }

            throw new Error(`Erreur API: ${res.status} ${res.statusText}`);
        }
        return res.json();
    } catch (error) {
        console.error(`[API Fetch Error] ${url}`, error);
        throw error;
    }
}

// --- NOS FONCTIONS ---

// GET : Récupérer les jeux
export async function getJeux() {
    // On dit à TS que fetchAPI va renvoyer un tableau de Jeu
    const json = await fetchAPI<Jeu[]>('jeu/list');
    return json.data;
}

export async function getEquipe(id?: number) {
    // On dit à TS que fetchAPI va renvoyer un tableau de Equipe

    const json = await fetchAPI<Equipe[]>('equipe/list');
    return json.data;
}
export async function selectEquipe(id: number) {
    const json = await fetchAPI<Equipe>(`equipe/select?id=${id}`);
    return json.data;
}

export async function createEquipe(nom: string, gamemaster: number) {
    const formData = new FormData();
    formData.append('nom', nom);
    formData.append('gamemaster', gamemaster.toString());
    formData.append('code', generateGroupCode())


    // Ici on attend un ID (number) en retour dans data
    const json = await fetchAPI<number>('equipe/add', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}

export async function findEquipeCode(code: string) {
    const json = await fetchAPI<Equipe[]>(`equipe/find?code=${code}`);
    // L'API renvoie un tableau, on prend le premier élément s'il existe
    return json.data && json.data.length > 0 ? json.data[0] : null;
}

export async function getPlayersEquipe(equipe: number) {
    const json = await fetchAPI<Joueur[]>(`equipe/listPlayers?id_e=${equipe}`);
    return json.data
}

export async function getGamemaster(equipe: number) {
    const json = await fetchAPI<Joueur[]>(`equipe/gamemaster?id_e=${equipe}`);
    // L'API renvoie un tableau, on prend le premier élément s'il existe
    return json.data && json.data.length > 0 ? json.data[0] : null;
}

export async function getPlayers() {
    const json = await fetchAPI<Joueur[]>('joueur/list')
    return json.data
}


// POST : Créer un joueur
// nom: string -> car un nom est du texte
export async function createJoueur(nom: string) {
    const formData = new FormData();
    formData.append('nom', nom);

    // Ici on attend un ID (number) en retour dans data
    const json = await fetchAPI<number>('joueur/add', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}

export async function addNewJoueurEquipe(nom: string, equipe: number) {
    const formData = new FormData();
    formData.append("id_e", equipe.toString());
    const addedPlayer = await createJoueur(nom)
    formData.append("id_j", addedPlayer.toString())
    const json = await fetchAPI('equipe/addPlayer', {
        method: 'POST',
        body: formData,
    })

    return addedPlayer;
}

export async function addExistantJoueurEquipe(joueur: number, equipe: number) {
    const formData = new FormData();
    formData.append("id_e", equipe.toString());
    formData.append("id_j", joueur.toString())
    const json = await fetchAPI('equipe/addPlayer', {
        method: 'POST',
        body: formData,
    })

    return json.data;
}

// POST : Progression
// Les IDs sont des nombres (int dans la BDD) -> number


export async function getTeamProgress(idE: number) {
    const json = await fetchAPI<any>(`gameplay/teamProgress?id_e=${idE}`);
    return json.data;
}

export async function saveTeamProgress(idE: number, idLvl?: number, currentStep?: string) {
    const formData = new FormData();
    formData.append('id_e', idE.toString());
    if (idLvl) formData.append('id_lvl', idLvl.toString());
    if (currentStep) formData.append('current_step', currentStep);

    const json = await fetchAPI('gameplay/updateTeamProgress', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}

export async function savePlayerProgress(idE: number, idJ: number, currentStep: string, idLvl: number) {
    const formData = new FormData();
    formData.append('id_e', idE.toString());
    formData.append('id_j', idJ.toString());
    // current_step n'est pas nécessaire pour la progression joueur selon la demande, mais id_lvl l'est
    // Cependant, l'API PHP attend peut-être current_step si elle a été modifiée précédemment.
    // Vérifions index.php : updatePlayerProgress attend id_e, id_j, id_lvl et optionnellement current_step
    // La demande dit : "pour la progression du joueur il faut envoyer id_e, id_j et id_lvl"
    // Je vais laisser current_step car il est dans la signature et peut être utile, mais je m'assure que id_lvl est bien là.

    formData.append('id_lvl', idLvl.toString());
    // On envoie aussi current_step au cas où l'API PHP a été mise à jour pour le stocker aussi
    formData.append('current_step', currentStep);

    const json = await fetchAPI('gameplay/updatePlayerProgress', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}


// GET : Dashboard
export interface DashboardEquipe extends Equipe {
    joueurs: (Joueur & { is_gm: boolean })[];
    progression: {
        id_lvl: number;
        current_step: string;
    };
}

export async function getDashboardData() {
    const json = await fetchAPI<DashboardEquipe[]>('equipe/dashboard');
    return json.data;
}

// GET : Score
// Get the score of team
export async function getTeamScores(idE: number, idLvl: number) {
    const json = await fetchAPI<any[]>(`gameplay/scores?id_e=${idE}&id_lvl=${idLvl}`);
    return json.data;
}

// POST : Valider une sous-étape (Manche)
export async function validateStep(idJ: number, idLvl: number, step: number, score: number) {
    const formData = new FormData();
    formData.append('id_j', idJ.toString());
    formData.append('id_lvl', idLvl.toString());
    formData.append('step', step.toString());
    formData.append('score', score.toString());

    const json = await fetchAPI('gameplay/validate', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}

// POST : Valider une sous-étape ET vérifier la synchronisation (Smart Validation)
export async function validateAndProgress(idJ: number, idE: number, idLvl: number, step: number, score: number) {
    const formData = new FormData();
    formData.append('id_j', idJ.toString());
    formData.append('id_e', idE.toString());
    formData.append('id_lvl', idLvl.toString());
    formData.append('step', step.toString());
    formData.append('score', score.toString());

    const json = await fetchAPI<{
        complete: boolean;
        validated: number;
        required: number;
        missing: Array<{ id: number; nom: string }>;
    }>('gameplay/validateAndProgress', {
        method: 'POST',
        body: formData,
    });

    return json.data;
}

// GET : Vérifier si toute l'équipe a terminé un niveau
export async function checkTeamLevelCompletion(idE: number, idLvl: number) {
    const json = await fetchAPI<{
        complete: boolean;
        missing: Array<{ id: number; nom: string; progress: string }>;
        expected_steps: number;
        total_players: number;
    }>(`gameplay/checkCompletion?id_e=${idE}&id_lvl=${idLvl}`);
    return json.data;
}

// GET : Vérifier si toute l'équipe a terminé une STEP spécifique (Sync Lock)
export async function checkStepCompletion(idE: number, idLvl: number, step: number) {
    const json = await fetchAPI<{
        complete: boolean;
        validated: number;
        required: number;
        missing: Array<{ id: number; nom: string }>;
    }>(`gameplay/checkStepCompletion?id_e=${idE}&id_lvl=${idLvl}&step=${step}`);
    return json.data;
}

