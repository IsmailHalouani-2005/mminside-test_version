import {getGamemaster, Joueur} from "@/services/api";
import React from "react";

export default async function GamemasterGetter ({teamID}: {teamID : number}) {
    try {
        const result = await getGamemaster(teamID);

        // Handle case where API might return an array
        let gamemaster: Joueur | null = null;
        if (Array.isArray(result)) {
            gamemaster = result.length > 0 ? result[0] : null;
        } else {
            gamemaster = result;
        }
        if (!gamemaster) {
            return <span className="text-gray-400 text-sm">Pas de GM</span>;
        }
        return (<span>{gamemaster.nom}</span>);
    } catch (error) {
        console.error("Erreur lors de la récupération du gamemaster", error);
        return <span className="text-red-400 text-sm">Erreur</span>;
    }
}
