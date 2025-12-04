// src/app/groupe/salle-attente/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";
import {router} from "next/client";

type Player = { pseudo: string; isReady: boolean };

export default function SalleAttentePage() {
    const searchParams = useSearchParams();
    const prenom = searchParams.get("prenom") ?? "";
    const code = searchParams.get("code") ?? "";
    const uid = searchParams.get("uid")??"";

    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [loading, setLoading] = useState(true);
    const MAX_PLAYERS = 4;

    useEffect(() => {
        if (!code) return;

        // ✅ RECUPÈRE TOUS LES JOUEURS PRÉSENTS DANS LA SALLE
        const playersRef = ref(rtdb, `rooms/${code}/players`);
        const unsubscribe = onValue(playersRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                // Transforme l'objet Firebase en tableau de TOUS les joueurs
                const allPlayers = Object.values(data) as Player[];
                setPlayersList(allPlayers);
                console.log("✅ Tous les joueurs récupérés:", allPlayers); // Debug
            } else {
                setPlayersList([]);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, [code]);

    const playersCount = playersList.length;
    const placesRestantes = Math.max(0, MAX_PLAYERS - playersCount);

    return (
        <main className="min-h-screen flex flex-col bg-[#F7F6F6] text-black">
            <Navbar prenom={prenom} showHome={false} showPlay={true} showChat={true}/>

            <section className="flex-1 flex items-center justify-center px-6">
                <div className="w-full max-w-xs flex flex-col items-center gap-8">
                    <div className="w-full flex items-stretch gap-3">
                        <div className="flex-1 rounded-[25px] bg-white shadow-md px-6 py-4 flex items-center text-sm text-gray-400">
                            Nom de l'équipe
                        </div>
                        <div className="w-28 rounded-[25px] bg-[#FFB8B8] shadow-md px-4 py-4 flex items-center justify-center text-xs font-semibold tracking-[0.08em]">
                            {code || "XXXXXXX"}
                        </div>
                    </div>

                    <div className="w-full rounded-[25px] bg-white shadow-md px-5 py-4">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-xs font-semibold text-gray-500">Joueurs</p>
                            <p className="text-xs text-gray-400">
                                {playersCount}/{MAX_PLAYERS}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 min-h-[120px]">
                            {loading ? (
                                <div className="col-span-2 text-center text-xs text-gray-400 italic py-8">
                                    Recherche de joueurs...
                                </div>
                            ) : playersList.length === 0 ? (
                                <div className="col-span-2 text-center text-xs text-gray-400 italic py-8">
                                    Aucun joueur en attente
                                </div>
                            ) : (
                                <>
                                    {/* ✅ AFFICHE TOUS LES JOUEURS RÉCUPÉRÉS */}
                                    {playersList.map((joueur, index) => (
                                        <div
                                            key={`${joueur.pseudo}-${index}`} // Meilleure clé
                                            className={`w-full rounded-[25px] px-6 py-3 text-xs shadow-md border-2 flex items-center justify-center text-center h-12 ${
                                                joueur.isReady
                                                    ? "bg-[#FFB8B8] border-[#FFB8B8] text-black font-semibold"
                                                    : "bg-white border-[#FFC9C9] text-gray-700"
                                            }`}
                                            title={joueur.isReady ? "Prêt" : "En attente"}
                                        >
                                            <span className="truncate">{joueur.pseudo}</span>
                                            {joueur.isReady && (
                                                <div className="ml-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                            )}
                                        </div>
                                    ))}

                                    {placesRestantes > 0 ? (
                                        <div className="w-full rounded-[25px] bg-gradient-to-r from-gray-800 to-black px-6 py-3 text-xs shadow-md flex items-center justify-center text-white font-semibold h-12">
                                            {placesRestantes} en attente...
                                        </div>
                                    ) : (
                                        <div className="w-full rounded-[25px] bg-red-500 px-6 py-3 text-xs shadow-md flex items-center justify-center text-white font-semibold h-12">
                                            🏁 Complet
                                        </div>
                                    )}

                                </>
                            )}
                        </div>

                    </div>

                    <button
                        type="button"
                        className="w-full rounded-[25px] bg-[#FFB8B8] px-6 py-4 text-xs font-semibold uppercase shadow-md text-black"
                        onClick={() => {
                            if (!uid) return; // éventuellement un check
                            router.push(`/dashboard/${uid}`);
                        }}
                    >
                        {loading ? "LANCEMENT..." : "COMMENCER"}
                    </button>
                </div>
            </section>
        </main>
    );
}
