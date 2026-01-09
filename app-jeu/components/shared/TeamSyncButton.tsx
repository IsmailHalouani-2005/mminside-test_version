"use client";

import { useState } from "react";
import { useGameState } from "@/hooks/useGameState";
import { MockApi } from "@/services/mockApi";
import { StepId } from "@/types/game";

export default function TeamSyncButton() {
    const { currentStep, goToNextStep } = useGameState();
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const checkStatus = async () => {
        setLoading(true);
        setStatusMessage(null);

        try {
            // "team-1" est hardcodé pour le moment, comme dans l'ancien useSync
            const response = await MockApi.checkTeamStatus("team-1");

            if (response.success) {
                // LOGIQUE MOCK :
                // Pour le prototype, on considère que si on clique, c'est bon.
                // Dans la vraie vie, l'API renverrait { shouldMoveToStep: '...' } si tout le monde est prêt.

                // Si l'API renvoie une step spécifique
                if (response.data?.shouldMoveToStep) {
                    if (response.data.shouldMoveToStep !== currentStep) {
                        goToNextStep(response.data.shouldMoveToStep);
                    } else {
                        setStatusMessage("L'équipe n'a pas encore fini !");
                    }
                } else {
                    // Fallback pour le mock : on passe à l'étape suivante (logique de démo)
                    // Il faudrait savoir QUELLE est l'étape suivante, mais goToNextStep attend un ID.
                    // useGameState ne donne pas "getNextStep", il faut connaitre l'ID.
                    // Donc pour ce bouton générique, c'est compliqué sans info API.

                    // MAIS : useGameState expose `goToNextStep` qui prend un `StepId`.
                    // Si on veut juste "passer à la suite" sans savoir laquelle, c'est le serveur qui doit le dire.

                    // Pour le test, on va simuler que le serveur nous dit d'aller à la suite.
                    // On va juste afficher un message pour l'instant si l'API ne renvoie rien.
                    setStatusMessage("En attente des autres joueurs...");
                }
            } else {
                setStatusMessage("Erreur lors de la vérification.");
            }
        } catch (error) {
            console.error("Sync error:", error);
            setStatusMessage("Erreur de connexion.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2">
            {statusMessage && (
                <div className="bg-black/80 text-white text-xs px-3 py-1 rounded-full animate-fade-in">
                    {statusMessage}
                </div>
            )}
            <button
                onClick={checkStatus}
                disabled={loading}
                className={`
                    flex items-center gap-2 px-4 py-3 rounded-full font-bold shadow-xl transition-all
                    ${loading
                        ? 'bg-gray-500 cursor-wait'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 active:scale-95 text-white'
                    }
                `}
            >
                {loading ? (
                    <span className="animate-spin">🔄</span>
                ) : (
                    <span>🔄</span>
                )}
                <span className="hidden sm:inline">Vérifier l'équipe</span>
            </button>
        </div>
    );
}
