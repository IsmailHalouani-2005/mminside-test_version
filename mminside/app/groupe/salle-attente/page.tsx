"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
    cleanInactivePlayers,
    keepAlive,
    togglePlayerReady,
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
    const auth = getAuth();

    // États
    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [myPlayer, setMyPlayer] = useState<Player | null>(null);
    const [hostId, setHostId] = useState<string | null>(null);
    const [teamName, setTeamName] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentUserUid, setCurrentUserUid] = useState<string | null>(null);

    // Calculs pour l'interface
    const notAllReady = playersList.some(j => !j.isReady);
    const canStart = !notAllReady && playersList.length > 0;

    // 1. Auth : Récupérer l'ID utilisateur courant
    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user) setCurrentUserUid(user.uid);
        });
        return () => unsubscribeAuth();
    }, [auth]);

    // 2. Écoute de la Room (Le Cœur du Temps Réel)
    useEffect(() => {
        if (!code) return;
        const roomRef = ref(rtdb, `rooms/${code}`);

        const unsubscribeRoom = onValue(roomRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();

                // REDIRECTION AUTOMATIQUE : Si le jeu commence (statut INGAME)
                if (data.status === "INGAME" && data.currentStep > 0) {
                    router.push(`/game/${code}`);
                    return;
                }

                setHostId(data.hostId);

                // Mise à jour du nom d'équipe (si différent de l'input actuel)
                if (data.teamName && data.teamName !== teamName) {
                    setTeamName(data.teamName);
                }

                const playersData = data.players || {};
                const playersArray: Player[] = Object.entries(playersData).map(([key, value]: [string, any]) => ({
                    uid: key,
                    pseudo: value.pseudo,
                    isReady: value.isReady,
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

    // 3. Identifier "Mon Joueur" dans la liste
    useEffect(() => {
        if (currentUserUid && playersList.length > 0) {
            const me = playersList.find(p => p.uid === currentUserUid);
            setMyPlayer(me || null);
        }
    }, [currentUserUid, playersList]);

    // 4. Keep Alive (Dire "Je suis là" après un refresh)
    useEffect(() => {
        if (code && currentUserUid) keepAlive(code);
    }, [code, currentUserUid]);

    // 5. Nettoyage des joueurs inactifs (Seulement si je suis l'hôte)
    useEffect(() => {
        if (!code || !hostId || currentUserUid !== hostId) return;
        const interval = setInterval(() => cleanInactivePlayers(code), 60 * 1000);
        return () => clearInterval(interval);
    }, [code, hostId, currentUserUid]);


    // --- HANDLERS (Actions Utilisateur) ---

    const handleReadyClick = async () => {
        if (!myPlayer) return;
        try {
            await togglePlayerReady(code, !myPlayer.isReady);
        } catch (e) {
            console.error(e);
        }
    };

    const handleStartGame = async () => {
        if (!canStart) return;
        try {
            await startGame(code);
        } catch (e) {
            console.error("Erreur start game", e);
        }
    };

    // Sauvegarde du nom quand on quitte le champ (pour ne pas spammer la DB)
    const handleTeamNameBlur = () => {
        if (code) updateTeamName(code, teamName);
    };

    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <section className="flex-1 flex flex-col items-center px-6 mt-6">
                <h1 className="text-xl font-bold mb-4 text-center">Salle d&apos;attente</h1>

                {/* Code Room */}
                <div className="w-full max-w-xs mb-6 text-center">
                    <p className="text-gray-500 text-xs mb-1 uppercase">Code de la room</p>
                    <div className="text-3xl font-mono font-bold tracking-widest text-emerald-500 bg-emerald-50 py-2 rounded-lg border border-emerald-100 select-all">
                        {code}
                    </div>
                </div>

                {/* Nom d'équipe */}
                <div className="w-full max-w-xs mb-8">
                    <label className="text-xs text-gray-400 font-bold mb-1 block ml-1">NOM DE L&apos;ÉQUIPE</label>
                    <input
                        type="text"
                        placeholder="Mettez le nom de votre équipe"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        onBlur={handleTeamNameBlur}
                        className="w-full text-center font-bold text-lg bg-white p-3 rounded-lg border-2 border-gray-200 focus:border-emerald-400 focus:outline-none transition-colors placeholder-gray-300"
                    />
                </div>

                {/* Liste Joueurs */}
                <div className="w-full max-w-xs mb-8">
                    <div className="mb-2 flex justify-between items-end">
                        <div>
                            <p className="text-sm font-bold">Joueurs connectés</p>
                            <div className="h-0.5 w-16 bg-emerald-500 mt-1" />
                        </div>
                        <span className="text-xs text-gray-400">{playersList.length} participant(s)</span>
                    </div>

                    <div className="flex flex-col gap-2">
                        {loading ? (
                            <p className="text-sm text-gray-400 italic text-center py-4">Chargement...</p>
                        ) : (
                            playersList.map((joueur) => (
                                <div
                                    key={joueur.uid}
                                    className={`flex items-center gap-3 rounded-md px-4 py-3 text-sm transition-all border ${
                                        joueur.isOnline
                                            ? (joueur.uid === myPlayer?.uid ? "border-emerald-200 bg-emerald-50" : "border-transparent bg-gray-100")
                                            : "border-gray-200 bg-gray-50 opacity-60"
                                    }`}
                                >
                                    {/* Statut (Online / Ready) */}
                                    <span
                                        className={`h-3 w-3 rounded-full shadow-sm transition-colors duration-300 ${
                                            !joueur.isOnline ? 'bg-gray-400' :
                                                joueur.isReady ? 'bg-green-500 ring-2 ring-green-200' : 'bg-orange-300'
                                        }`}
                                    />

                                    <div className="flex-1 flex flex-col">
                                        <span className="font-medium flex items-center">
                                            {joueur.pseudo}
                                            {joueur.uid === myPlayer?.uid && <span className="text-[10px] text-emerald-600 font-normal ml-1 bg-emerald-100 px-1 rounded">MOI</span>}
                                            {joueur.uid === hostId && <span className="ml-2 text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded border border-yellow-200">HÔTE</span>}
                                        </span>
                                        {!joueur.isOnline && <span className="text-[10px] text-red-400 font-semibold">Hors ligne</span>}
                                    </div>

                                    <span className={`text-xs ${joueur.isReady ? "text-green-600 font-bold" : "text-gray-400"}`}>
                                        {joueur.isOnline ? (joueur.isReady ? "PRÊT" : "...") : ""}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Boutons */}
                <div className="w-full max-w-xs mt-auto mb-8 space-y-3">
                    <button
                        onClick={handleReadyClick}
                        disabled={loading || !myPlayer}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                            myPlayer?.isReady
                                ? "bg-white border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-50"
                                : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-emerald-200"
                        }`}
                    >
                        {loading ? "..." : (myPlayer?.isReady ? "ANNULER" : "JE SUIS PRÊT !")}
                    </button>

                    {/* BOUTON START : Visible seulement pour l'hôte */}
                    {myPlayer && hostId && myPlayer.uid === hostId && (
                        <button
                            onClick={handleStartGame}
                            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                                canStart
                                    ? "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-emerald-200"
                                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                            }`}
                            disabled={!canStart}
                        >
                            <span>COMMENCER L&apos;AVENTURE</span>
                            {canStart && <span>🚀</span>}
                        </button>
                    )}

                    {myPlayer?.uid === hostId && !canStart && playersList.length > 0 && (
                        <p className="text-center text-[10px] text-red-400">
                            Tous les joueurs doivent être &quot;Prêt&quot; pour commencer.
                        </p>
                    )}
                </div>
            </section>

            <footer className="py-4 text-center text-[10px] text-gray-400">
                Copyright © 2025 - MMI
            </footer>
        </main>
    );
}