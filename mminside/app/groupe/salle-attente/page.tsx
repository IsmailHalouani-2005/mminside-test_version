// src/app/groupe/salle-attente/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";

type Player = {
    pseudo: string;
    isReady: boolean;
}
export default function SalleAttentePage() {
    const searchParams = useSearchParams();
    const prenom = searchParams.get("prenom") ?? "";
    const code = searchParams.get("code") ?? "";

    const [playersList, setPlayersList] = useState<Player[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    const joueurs = [prenom].filter(Boolean);

    useEffect(() => {
        if (!code) return;

        // 1. Référence vers la liste des joueurs de CETTE room
        const playersRef = ref(rtdb, `rooms/${code}/players`);

        // 2. Écouteur Temps Réel (Le remplaçant du SSE)
        const unsubscribe = onValue(playersRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                // Firebase renvoie un objet { "uid1": {pseudo...}, "uid2": {pseudo...} }
                // On transforme ça en tableau pour l'afficher
                const playersArray = Object.values(data) as Player[];
                setPlayersList(playersArray);
            } else {
                setPlayersList([]);
            }
            setLoading(false);
        });

        // 3. Nettoyage quand on quitte la page
        return () => unsubscribe();
    }, [code]);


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
                            <p className="text-sm text-gray-400 italic">Chargement des joueurs...</p>
                        ) : (
                            playersList.map((joueur, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 rounded-md bg-gray-100 px-4 py-3 text-sm transition-all animate-in fade-in slide-in-from-bottom-2"
                                >
                                    <span className={`h-2.5 w-2.5 rounded-full ${joueur.isReady ? 'bg-green-500' : 'bg-emerald-500'}`} />
                                    <span className="font-medium">{joueur.pseudo}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <footer className="py-4 text-center text-[10px] text-gray-400">
                Copyright © 2025 - MMI
            </footer>
        </main>
    );
}
