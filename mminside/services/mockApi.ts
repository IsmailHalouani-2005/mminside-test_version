import { ApiResponse, StepId } from "@/types/game";

// Simulation d'une latence réseau
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const MockApi = {
    checkTeamStatus: async (teamId: string): Promise<ApiResponse<{ shouldMoveToStep?: StepId }>> => {
        await delay(500);
        // Logique simulée : Pour l'instant, ça renvoie rien de spécial, sauf si on force un changement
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
        return { success: true };
    }
};
