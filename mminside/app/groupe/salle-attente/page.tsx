"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
    cleanInactivePlayers,
    checkAndMigrateHost, // ✅ Import de la migration
    keepAlive,
    startGame,
    updateTeamName
} from "@/app/lib/game";

type Player = {
    uid: string;
    pseudo: string;
    isReady: boolean;
    isOnline: boolean;
};

export default function SalleAttentePage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const code = searchParams.get("code") ?? "";
    const prenomUrl = searchParams.get("prenom") ?? "";

    const auth = getAuth();

    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [hostId, setHostId] = useState<string | null>(null);
    const [teamName, setTeamName] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentUserUid, setCurrentUserUid] = useState<string | null>(null);

    const MAX_PLAYERS = 4;

    // 1. Auth
    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user) setCurrentUserUid(user.uid);
        });
        return () => unsubscribeAuth();
    }, [auth]);

    // 2. Écoute de la Room
    useEffect(() => {
        if (!code) return;
        const roomRef = ref(rtdb, `rooms/${code}`);

        const unsubscribeRoom = onValue(roomRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();

                // Redirection si le jeu commence
                if (data.status === "INGAME" && data.currentStep > 0) {
                    router.push(`/game/${code}`);
                    return;
                }

                setHostId(data.hostId);

                // Mise à jour du nom d'équipe si modifié par quelqu'un d'autre
                if (data.teamName && data.teamName !== teamName) {
                    setTeamName(data.teamName);
                }

                const playersData = data.players || {};
                const playersArray: Player[] = Object.entries(playersData).map(([key, value]: [string, any]) => ({
                    uid: key,
                    pseudo: value.pseudo,
                    isReady: true, // Visuellement prêt dès qu'on est là
                    isOnline : value.isOnline
                }));

                setPlayersList(playersArray);
            } else {
                setPlayersList([]);
            }
            setLoading(false);
        });
        return () => unsubscribeRoom();
    }, [code, router]); // eslint-disable-line react-hooks/exhaustive-deps

    // 3. Keep Alive (Présence)
    useEffect(() => {
        if (code && currentUserUid) keepAlive(code);
    }, [code, currentUserUid]);

    // 4. Nettoyage des joueurs fantômes (Hôte uniquement)
    useEffect(() => {
        if (!code || !hostId || currentUserUid !== hostId) return;
        const interval = setInterval(() => cleanInactivePlayers(code), 60 * 1000);
        return () => clearInterval(interval);
    }, [code, hostId, currentUserUid]);

    // 5. ✅ Surveillance du Chef (Tout le monde vérifie)
    useEffect(() => {
        if (!code) return;
        // On vérifie toutes les 5 secondes si le chef est toujours vivant
        // S'il est mort depuis >30s, checkAndMigrateHost nommera un nouveau chef
        const interval = setInterval(() => {
            checkAndMigrateHost(code);
        }, 5000);
        return () => clearInterval(interval);
    }, [code]);


    // --- HANDLERS ---

    const handleStartGame = async () => {
        if (currentUserUid !== hostId) return;
        try {
            await startGame(code);
        } catch (e) {
            console.error("Erreur start game", e);
        }
    };

    const handleTeamNameBlur = () => {
        if (code) updateTeamName(code, teamName);
    };

    const playersCount = playersList.length;
    const placesRestantes = Math.max(0, MAX_PLAYERS - playersCount);
    const isHost = currentUserUid === hostId;

    return (
        <main className="min-h-screen flex flex-col bg-[#F7F6F6] text-black">
            <Navbar prenom={prenomUrl} showHome={false} showPlay={true} />

            <section className="flex-1 flex items-center justify-center px-6">
                <div className="w-full max-w-xs flex flex-col items-center gap-8">

                    {/* Nom d'équipe + Code */}
                    <div className="w-full flex items-stretch gap-3">
                        <div className="flex-1 rounded-[25px] bg-white shadow-md px-0 py-0 flex items-center text-sm text-gray-400 overflow-hidden">
                            <input
                                type="text"
                                value={teamName}
                                onChange={(e) => setTeamName(e.target.value)}
                                onBlur={handleTeamNameBlur}
                                placeholder="Nom de l'équipe"
                                className="w-full h-full px-6 py-4 outline-none text-black placeholder-gray-400 bg-transparent text-sm text-center"
                            />
                        </div>
                        <div className="w-28 rounded-[25px] bg-[#FFB8B8] shadow-md px-4 py-4 flex items-center justify-center text-xs font-semibold tracking-[0.08em]">
                            {code || "..."}
                        </div>
                    </div>

                    {/* Liste des Joueurs */}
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
                                    Chargement...
                                </div>
                            ) : playersList.length === 0 ? (
                                <div className="col-span-2 text-center text-xs text-gray-400 italic py-8">
                                    La room semble vide...
                                </div>
                            ) : (
                                <>
                                    {playersList.map((joueur) => (
                                        <div
                                            key={joueur.uid}
                                            className={`w-full rounded-[25px] px-3 py-3 text-xs shadow-md border-2 flex items-center justify-center text-center h-12 relative ${
                                                joueur.isOnline
                                                    ? "bg-[#FFB8B8] border-[#FFB8B8] text-black font-semibold"
                                                    : "bg-gray-100 border-gray-200 text-gray-400"
                                            }`}
                                        >
                                            <span className="truncate w-full px-1">
                                                {joueur.pseudo}
                                                {joueur.uid === currentUserUid && " (Moi)"}
                                            </span>

                                            {/* Couronne Hôte */}
                                            {joueur.uid === hostId && (
                                                <span className="absolute -top-1 -right-1 bg-yellow-400 text-[8px] w-4 h-4 flex items-center justify-center rounded-full border border-white shadow-sm">👑</span>
                                            )}
                                        </div>
                                    ))}

                                    {placesRestantes > 0 && Array.from({ length: placesRestantes }).map((_, i) => (
                                        <div key={`empty-${i}`} className="w-full rounded-[25px] bg-white border-2 border-[#F0F0F0] border-dashed px-6 py-3 text-xs flex items-center justify-center text-gray-300 font-semibold h-12">
                                            ...
                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                    </div>

                    {/* Bouton Commencer (Hôte uniquement) */}
                    {isHost ? (
                        <button
                            type="button"
                            onClick={handleStartGame}
                            className="w-full rounded-[25px] bg-[#FFB8B8] px-6 py-4 text-xs font-semibold uppercase shadow-md text-black transition-transform active:scale-95 hover:bg-[#ffacac]"
                        >
                            COMMENCER
                        </button>
                    ) : (
                        <div className="w-full rounded-[25px] bg-gray-200 px-6 py-4 text-xs font-semibold uppercase text-gray-400 text-center select-none">
                            EN ATTENTE DE L'HÔTE...
                        </div>
                    )}

                </div>
            </section>
        </main>
    );
}