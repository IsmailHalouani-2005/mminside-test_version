"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";
import {getAuth, onAuthStateChanged} from "firebase/auth";
import {togglePlayerReady} from "@/app/lib/game";

type Player = {
    uid: string;
    pseudo: string;
    isReady: boolean;
}
export default function SalleAttentePage() {
    const searchParams = useSearchParams();
    const prenom = searchParams.get("prenom") ?? "";
    const code = searchParams.get("code") ?? "";
    const auth = getAuth()

    const [playersList, setPlayersList] = useState<Player[]>([])
    const [myPlayer, setMyPlayer] = useState<Player|null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [currentUserUid, setCurrentUserUid] = useState<string | null>(null)

    const joueurs = [prenom].filter(Boolean);
    // TODO BACK

    // 1. On récupère l'utilisateur connecté
    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user) {
                setCurrentUserUid(user.uid);
            }
        });
        return () => unsubscribeAuth();
    }, [auth]);

    // 2. On écoute la Realtime Database pour cette Room
    useEffect(() => {
        if (!code) return;

        const playersRef = ref(rtdb, `rooms/${code}/players`);

        // La fonction onValue se déclenche à CHAQUE changement dans la DB
        const unsubscribeRoom = onValue(playersRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();

                // Transformation des données : Objet {uid: {data}} -> Tableau [{uid, data}]
                const playersArray: Player[] = Object.entries(data).map(([key, value]: [string, any]) => ({
                    uid: key,
                    pseudo: value.pseudo,
                    isReady: value.isReady
                }));

                setPlayersList(playersArray);
            } else {
                setPlayersList([]);
            }
            setLoading(false);
        });

        // Nettoyage quand on quitte la page
        return () => unsubscribeRoom();
    }, [code]);

    // 3. On met à jour "Mon Joueur" quand la liste ou l'auth change
    useEffect(() => {
        if (currentUserUid && playersList.length > 0) {
            const me = playersList.find(p => p.uid === currentUserUid);
            setMyPlayer(me || null);
        }
    }, [currentUserUid, playersList]);

    // Action du bouton
    const handleReadyClick = async () => {
        if (!myPlayer) return;
        // On inverse l'état actuel (si true -> false, si false -> true)
        try {
            await togglePlayerReady(code, !myPlayer.isReady);
        } catch (e) {
            console.error("Erreur lors du changement de statut", e);
        }
    };

    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <section className="flex-1 flex flex-col items-center px-6 mt-6">
                <h1 className="text-xl font-bold mb-4 text-center">
                    En attente des autres joueurs...
                </h1>

                <input
                    type="text"
                    value={code}
                    readOnly
                    className="w-full max-w-xs rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-center mb-8"
                />

                <div className="w-full max-w-xs">
                    <div className="mb-2">
                        <p className="text-sm font-bold">Joueurs</p>
                        <div className="h-0.5 w-16 bg-emerald-500 mt-1" />
                    </div>

                    <div className="flex flex-col gap-2">
                        {loading ? (
                            <p className="text-sm text-gray-400 italic text-center py-4">Chargement...</p>
                        ) : (
                            playersList.map((joueur) => (
                                <div
                                    key={joueur.uid}
                                    className={`flex items-center gap-3 rounded-md px-4 py-3 text-sm transition-all border ${
                                        joueur.uid === myPlayer?.uid ? "border-emerald-200 bg-emerald-50" : "border-transparent bg-gray-100"
                                    }`}
                                >
                                    {/* Pastille de statut */}
                                    <span
                                        className={`h-3 w-3 rounded-full shadow-sm transition-colors duration-300 ${
                                            joueur.isReady ? 'bg-green-500 ring-2 ring-green-200' : 'bg-orange-300'
                                        }`}
                                    />

                                    <span className="font-medium flex-1">
                                        {joueur.pseudo}
                                        {joueur.uid === myPlayer?.uid && <span className="text-xs text-emerald-600 font-normal ml-1">(Moi)</span>}
                                    </span>

                                    {/* Petit texte d'état */}
                                    <span className={`text-xs ${joueur.isReady ? "text-green-600 font-bold" : "text-gray-400"}`}>
                                        {joueur.isReady ? "PRÊT" : "..."}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                {/* BOUTON D'ACTION (Fixé en bas de la section) */}
                <div className="w-full max-w-xs mt-auto mb-8">
                    <button
                        onClick={handleReadyClick}
                        disabled={loading || !myPlayer}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                            myPlayer?.isReady
                                ? "bg-white border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-50"
                                : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-emerald-200"
                        }`}
                    >
                        {loading ? "Chargement..." : (myPlayer?.isReady ? "ANNULER" : "JE SUIS PRÊT !")}
                    </button>

                    {/* Info pour le host seulement (Logique basique : le premier arrivé est le host) */}
                    {myPlayer && playersList.length > 0 && myPlayer.uid === playersList[0].uid && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                            <p className="text-center text-[10px] text-blue-500 font-semibold mb-1">
                                👑 Vous êtes l&apos;hôte
                            </p>
                            <p className="text-center text-[10px] text-gray-500">
                                La partie se lancera automatiquement quand tout le monde sera prêt.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <footer className="py-4 text-center text-[10px] text-gray-400">
                Copyright © 2025 - MMI
            </footer>
        </main>
    );
}
