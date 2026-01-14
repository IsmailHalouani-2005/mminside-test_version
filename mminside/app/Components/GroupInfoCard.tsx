"use client";

import { useEffect, useState } from "react";
import { findEquipeCode, getGamemaster, getPlayersEquipe, Equipe } from "@/services/api";

type Player = {
    uid: string;
    pseudo: string;
    isOnline: boolean;
};

// Polling interval in milliseconds
const POLLING_INTERVAL = 3000;

export function GroupInfoCard({ code }: { code: string }) {
    const [teamName, setTeamName] = useState("");
    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [hostId, setHostId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [equipeId, setEquipeId] = useState<number | null>(null);

    // 1. Initial Load: Get Equipe ID from Code
    useEffect(() => {
        if (!code) return;

        const initLobby = async () => {
            try {
                const equipeData = await findEquipeCode(code);

                let eq: Equipe | null = null;
                if (Array.isArray(equipeData)) {
                    if (equipeData.length > 0) eq = equipeData[0];
                } else if (equipeData) {
                    eq = equipeData as Equipe;
                }

                if (eq) {
                    setEquipeId(eq.id);
                    setTeamName(eq.nom);
                    // Initial host check
                    const hostData = await getGamemaster(eq.id);
                    let hostPoints: any = hostData;
                    if (Array.isArray(hostData)) {
                        if (hostData.length > 0) hostPoints = hostData[0];
                        else hostPoints = null;
                    }
                    if (hostPoints && hostPoints.id) {
                        setHostId(hostPoints.id.toString());
                    }
                }
            } catch (e) {
                console.error("Erreur init GroupInfoCard", e);
            }
        };

        initLobby();
    }, [code]);

    // 2. Polling Loop
    useEffect(() => {
        if (!equipeId) return;

        const pollData = async () => {
            try {
                // A. Get Players
                const players = await getPlayersEquipe(equipeId);
                const mappedPlayers: Player[] = players.map((p: any) => ({
                    uid: p.id.toString(),
                    pseudo: p.nom,
                    isOnline: true // Assuming if in DB, they are 'online' contextually for this view
                }));
                setPlayersList(mappedPlayers);
                setLoading(false);

                // B. Update Host
                const hostData = await getGamemaster(equipeId);
                let hostPoints: any = hostData;
                if (Array.isArray(hostData)) {
                    if (hostData.length > 0) hostPoints = hostData[0];
                    else hostPoints = null;
                }
                if (hostPoints && hostPoints.id) {
                    setHostId(hostPoints.id.toString());
                }

            } catch (e) {
                console.error("Polling error in GroupInfoCard", e);
            }
        };

        // Poll immediately
        pollData();

        const interval = setInterval(pollData, POLLING_INTERVAL);
        return () => clearInterval(interval);
    }, [equipeId]);

    if (!code) return null;

    return (
        <div className="flex w-full flex-col gap-2">
            {/* Header: Nom d'équipe + Code */}
            <div className="flex w-full items-stretch gap-2">
                <input
                    disabled={true}
                    type="text"
                    value={teamName}
                    readOnly
                    placeholder="Nom de l'équipe"
                    className="flex-1 rounded-[15px] bg-white px-4 py-2 text-center text-xs font-bold text-foreground shadow-sm outline-none placeholder:text-placeholder_color disabled:opacity-100"
                />

                <div className="flex w-20 items-center justify-center rounded-[15px] bg-main px-2 py-2 text-[10px] font-bold tracking-wider text-foreground shadow-sm">
                    {code}
                </div>
            </div>

            {/* Liste des Joueurs */}
            <div className="w-full rounded-[20px] bg-white px-4 py-3 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                    <p className="text-[10px] font-semibold text-black">Équipe</p>
                    <p className="text-[10px] text-placeholder_color">
                        {playersList.length} membre(s)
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
