"use client";

import { useEffect } from "react";
import { useGameState } from "./useGameState";
import { MockApi } from "@/services/mockApi";

export const useSync = () => {
    const { currentStep, goToNextStep } = useGameState();

    useEffect(() => {
        // Polling toutes les 5 secondes
        const interval = setInterval(async () => {
            try {
                // En prod : Appeler la vraie API
                // const response = await Api.checkStatus(...);

                // Mock : On log juste pour montrer que ça tourne
                // const response = await MockApi.checkTeamStatus("team-1");
                // console.log("[useSync] Polling status...", response);

                // Logique de changement d'étape automatique via le serveur (ex: tout le monde a fini)
                // if (response.data?.shouldMoveToStep && response.data.shouldMoveToStep !== currentStep) {
                //   goToNextStep(response.data.shouldMoveToStep);
                // }
            } catch (error) {
                console.error("Sync error:", error);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [currentStep, goToNextStep]);
};
