
import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import {getEquipe, Equipe, getPlayersEquipe, Joueur, getPlayers} from "@/services/api";
import PlayerForm from "@/components/06_API_TEST/Equipe/PlayerForm";

export default async function RebusContainer() {
    const equipes:Equipe[] = await getEquipe()
    const players:Joueur[] = await getPlayersEquipe(1)
    const joueursAlone:Joueur[] = await getPlayers()

    return (
        <main className="min-h-screen p-8 bg-gray-50 text-gray-800">
            <h1 className="text-4xl font-bold mb-8 text-blue-600">Escape Game MMI | EQUIPES</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Colonne 1 : Liste des équipes (Venant du PHP) */}
                <section className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Equipes disponibles</h2>
                    {equipes.length > 0 ? (
                        <ul className="space-y-2">
                            {equipes.map((e) => (
                                <li key={e.id} className="flex items-center justify-between bg-blue-50 p-3 rounded text-blue-800">
                                    <span className="font-medium">{e.nom}</span>
                                    <span className="font-medium">{players.map((j) => (<span>{j.nom}</span>))}</span>
                                    <span className="text-xs bg-blue-200 px-2 py-1 rounded-full text-blue-800">ID: {e.id}</span>
                                    <ol>
                                        {/*{joueurs.map(j => (*/}
                                        {/*    <li><span>{j.nom} {(j.id == e.gamemaster) ? "(gamemaster)" : ""}</span></li>*/}
                                        {/*))}*/}
                                    </ol>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500 italic">Aucun jeu trouvé.</p>
                    )}
                </section>

                <section className="bg-white p-6 rounded-lg shadow-md">

                    <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Nouveau Joueur</h2>
                    <PlayerForm />
                    <ul className="space-y-2">
                        {joueursAlone.map((j) => (
                            <li key={j.id} className="flex items-center justify-between bg-blue-50 p-3 rounded text-blue-800">
                                <span className="font-medium">{j.nom}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
}
