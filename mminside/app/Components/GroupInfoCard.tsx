"use client";

import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { rtdb } from "@/app/lib/firebase";
import { updateTeamName, cleanInactivePlayers, keepAlive } from "@/app/lib/game";

type Player = {
    uid: string;
    pseudo: string;
    isOnline: boolean;
};

export function GroupInfoCard({ code }: { code: string }) {
    const [teamName, setTeamName] = useState("");
    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [hostId, setHostId] = useState<string | null>(null);
    const [currentUserUid, setCurrentUserUid] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = getAuth();
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) setCurrentUserUid(user.uid);
        });
        return () => unsubscribe();
    }, []);

    // MAINTIEN DE LA CONNEXION (Présence)
    useEffect(() => {
        if (code && currentUserUid) {
            keepAlive(code);
        }
    }, [code, currentUserUid]);

    useEffect(() => {
        if (!code) return;

        const roomRef = ref(rtdb, `rooms/${code}`);
        const unsubscribe = onValue(roomRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();
                // On met à jour le nom seulement si on n'est pas en train de l'éditer (focus)
                // Mais pour faire simple, on accepte les mises à jour distantes. 
                // Idéalement il faudrait gérer le conflit local/distant, 
                // mais ici on va simplement sync le state si c'est différent et qu'on est pas l'host actif ?
                // Pour l'instant on sync tout le temps pour voir les changements des autres.
                if (data.teamName) setTeamName(data.teamName);

                setHostId(data.hostId);

                const playersData = data.players || {};
                const playersArray: Player[] = Object.entries(playersData).map(
                    ([key, value]: [string, any]) => ({
                        uid: key,
                        pseudo: value.pseudo,
                        isOnline: value.isOnline,
                    })
                );
                setPlayersList(playersArray);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [code]);

    const handleTeamNameBlur = () => {
        if (code && isHost) {
            updateTeamName(code, teamName);
        }
    };

    useEffect(() => {
        if (!code || !hostId || currentUserUid !== hostId) return;
        const interval = setInterval(() => cleanInactivePlayers(code), 5000);
        return () => clearInterval(interval);
    }, [code, hostId, currentUserUid]);

    if (!code) return null;

    const isHost = currentUserUid === hostId;

    return (
        <div className="flex w-full flex-col gap-2">
            {/* Header: Nom d'équipe + Code */}
            <div className="flex w-full items-stretch gap-2">
                <input
                    disabled={!isHost}
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    onBlur={handleTeamNameBlur}
                    placeholder="Nom de l'équipe"
                    className="flex-1 rounded-[15px] bg-input_bg px-4 py-2 text-center text-xs font-bold text-foreground shadow-sm outline-none placeholder:text-placeholder_color disabled:opacity-100"
                />

                <div className="flex w-20 items-center justify-center rounded-[15px] bg-main px-2 py-2 text-[10px] font-bold tracking-wider text-foreground shadow-sm">
                    {code}
                </div>
            </div>

            {/* Liste des Joueurs */}
            <div className="w-full rounded-[20px] bg-input_bg px-4 py-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                    <p className="text-[10px] font-semibold text-placeholder_color">Équipe</p>
                    <p className="text-[10px] text-placeholder_color">
                        {playersList.length} membres
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {loading ? (
                        <div className="col-span-2 py-2 text-center text-[10px] italic text-placeholder_color">
                            Chargement...
                        </div>
                    ) : (
                        playersList.map((joueur) => (
                            <div
                                key={joueur.uid}
                                className={[
                                    "flex h-8 w-full items-center justify-center gap-1 rounded-[15px] border px-2 text-center text-[9px] shadow-sm",
                                    joueur.isOnline
                                        ? "bg-main border-main text-foreground font-semibold"
                                        : "bg-input_bg_2 border-input_bg_2 text-placeholder_color",
                                ].join(" ")}
                            >
                                <span className="truncate">{joueur.pseudo}</span>
                                {joueur.uid === hostId && (
                                    <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-[6px] shadow-sm" title="Chef de groupe">
                                        👑
                                    </span>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
