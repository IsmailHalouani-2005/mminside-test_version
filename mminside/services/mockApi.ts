import { ApiResponse, StepId } from "@/types/game";

// Simulation d'une latence réseau
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// État global simulé pour le debug
let simulationState = {
    isStepValidated: false, // Est-ce que l'équipe a validé l'étape actuelle ?
};

export const MockApi = {
    // --- MÉTHODES DE DEBUG ---
    // Permet au frontend de changer l'état simulé (via le SessionSwitcher)
    setSimulationState: (key: keyof typeof simulationState, value: any) => {
        simulationState = { ...simulationState, [key]: value };
        console.log("[MockApi] State updated:", simulationState);
    },

    getSimulationState: () => simulationState,

    // --- MIROIR DE L'API PHP (simule le php du back)---

    checkTeamStatus: async (teamId: string): Promise<ApiResponse<{ shouldMoveToStep?: StepId }>> => {
        await delay(500);

        // Si l'étape est marquée comme "validée" dans la simulation/BDD
        if (simulationState.isStepValidated) {
            // Ici, l'API réelle renverrait l'ID de l'étape suivante.
            // Pour le mock, on renvoie une indication générique ou on laisse le client gérer.
            // Mais pour coller au TeamSyncButton qui attend "shouldMoveToStep", il faudrait savoir quelle est la prochaine.
            // Comme le Mock ne connait pas "la prochaine", on va tricher et renvoyer une valeur "NEXT"
            // que le hook useGameState devra interpréter ou alors le bouton "TeamSyncButton" fait juste goToNextStep().

            // On renvoie un objet vide mais succes=true, le bouton interprétera "c'est bon".
            return { success: true, data: { shouldMoveToStep: 'NEXT_STEP_AUTO' as StepId } };
        }

        // Si pas validé
        return { success: true, data: {} };
    },

    sendScore: async (teamId: string, score: number): Promise<ApiResponse<void>> => {
        await delay(500);
        console.log(`[MockApi] Score received for team ${teamId}: ${score}`);
        return { success: true };
    },

    validateStep: async (teamId: string, stepId: StepId): Promise<ApiResponse<void>> => {
        await delay(500);
        console.log(`[MockApi] Step ${stepId} validated for team ${teamId}`);
        // Dans une vraie API, ça mettrait à jour la BDD. Ici on met à jour notre simu.
        simulationState.isStepValidated = true;
        return { success: true };
    }
};
