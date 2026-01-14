"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import GameNavbar from "@/app/Components/Layouts/GameNavbar";
import { Button } from "@/app/Components/Input/Button";
import { InputText } from "@/app/Components/Input/InputText";
import { TempsRestant } from "@/app/Components/TempsRestant";
import {
    Equipe,
    Joueur,
    findEquipeCode,
    getPlayersEquipe,
    getTeamProgress,
    saveTeamProgress,
    getGamemaster
} from "@/services/api";
import { getSession } from "@/lib/session";

type Player = {
    uid: string; // Use string for consistency, though API returns number ID
    pseudo: string;
    isReady: boolean;
    isOnline: boolean;
};

// Polling interval in milliseconds
const POLLING_INTERVAL = 3000;

function SalleAttenteContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const code = searchParams.get("code") ?? "";
    const prenomUrl = searchParams.get("prenom") ?? "";
    // We expect 'uid' to be passed in the URL, which is the player ID
    const uidParam = searchParams.get("uid");

    // State
    const [playersList, setPlayersList] = useState<Player[]>([]);
    const [hostId, setHostId] = useState<string | null>(null);
    const [teamName, setTeamName] = useState("");
    const [loading, setLoading] = useState(true);
    const [currentUserId, setCurrentUserId] = useState<string | null>(uidParam);
    const [equipeId, setEquipeId] = useState<number | null>(null);
    const [statusMessage, setStatusMessage] = useState("");

    const MAX_PLAYERS = 4;

    // Session Recovery: If URL params are missing, try to restore from localStorage
    useEffect(() => {
        const session = getSession();

        // If we have a session but missing URL params, redirect with full params
        if (session && (!code || !uidParam)) {
            console.log("[SalleAttente] Recovering session from localStorage");
            router.replace(
                `/groupe/salle-attente?code=${session.groupCode}&prenom=${encodeURIComponent(session.playerName)}&uid=${session.playerUid}`
            );
        }
    }, [code, uidParam, router]);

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
                    setHostId(eq.gamemaster.toString());
                } else {
                    setStatusMessage("Équipe introuvable.");
                }
            } catch (e) {
                console.error("Erreur initLobby", e);
                setStatusMessage("Erreur lors du chargement du lobby.");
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
                    isReady: true, // Assuming everyone joined is "ready" for MVP
                    isOnline: true // Assuming if they are in DB they are "online"
                }));
                setPlayersList(mappedPlayers);
                setLoading(false);

                // B. Check Game Status (Level)
                try {
                    const progress = await getTeamProgress(equipeId);
                    if (progress && progress.id_lvl >= 1) {
                        // Game started!
                        router.push(`/pages/PageOutils?code=${code}`);
                        return; // Stop polling
                    }
                } catch (e) {
                    // Ignore error if progress not found (game not started)
                }

                // C. Check Host (in case checks failed initially)
                // C. Check Host (in case checks failed initially)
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
                console.error("Polling error", e);
            }
        };

        // Poll immediately
        pollData();

        const interval = setInterval(pollData, POLLING_INTERVAL);
        return () => clearInterval(interval);
    }, [equipeId, code, router]);


    const handleStartGame = async () => {
        if (!equipeId) return;
        try {
            // Set level to 1 to signal game start
            // Note: backend expects id_e and id_lvl
            await saveTeamProgress(equipeId, 1);
            router.push(`/pages/PageOutils?code=${code}`);
        } catch (e) {
            console.error("Erreur start game", e);
            alert("Erreur lors du lancement de la partie.");
        }
    };

    const playersCount = playersList.length;
    const placesRestantes = Math.max(0, MAX_PLAYERS - playersCount);
    const isHost = currentUserId && hostId && currentUserId === hostId;

    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground">
            <GameNavbar prenom={prenomUrl} showHome={false} showPlay={true} showChat={false} />
            <TempsRestant show mode="debut" startDate="2026-01-20T13:30:00+01:00" />

            <section className="flex flex-1 items-center justify-center px-6">
                <div className="flex w-full max-w-xs flex-col items-center gap-8">
                    {/* Nom d'équipe + Code */}
                    <div className="flex w-full items-stretch gap-3">
                        <InputText
                            disabled={true} // Team name fixed for now as backend update requires new endpoint
                            type="text"
                            value={teamName}
                            readOnly
                            placeholder="Nom de l'équipe"
                            className="flex-1 rounded-[25px] bg-input_bg px-6 py-4 text-center text-sm text-foreground shadow-md outline-none placeholder:text-placeholder_color"
                        />

                        <div className="flex w-28 items-center justify-center rounded-[25px] bg-main px-4 py-4 text-xs font-semibold tracking-[0.08em] text-foreground shadow-md">
                            {code || "..."}
                        </div>
                    </div>

                    {statusMessage && (
                        <div className="text-red-500 text-sm font-bold">{statusMessage}</div>
                    )}

                    {/* Liste des Joueurs */}
                    <div className="w-full rounded-[25px] bg-input_bg px-5 py-4 shadow-md">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="text-xs font-semibold text-placeholder_color">Joueurs</p>
                            <p className="text-xs text-placeholder_color">
                                {playersCount}/{MAX_PLAYERS}
                            </p>
                        </div>

                        <div className="grid min-h-[120px] grid-cols-2 gap-3">
                            {loading ? (
                                <div className="col-span-2 py-8 text-center text-xs italic text-placeholder_color">
                                    Chargement...
                                </div>
                            ) : playersList.length === 0 ? (
                                <div className="col-span-2 py-8 text-center text-xs italic text-placeholder_color">
                                    En attente de joueurs...
                                </div>
                            ) : (
                                <>
                                    {playersList.map((joueur) => (
                                        <div
                                            key={joueur.uid}
                                            className={[
                                                "relative flex h-12 w-full items-center justify-center rounded-[25px] border-2 px-3 py-3 text-center text-xs shadow-md",
                                                joueur.isOnline
                                                    ? "bg-main border-main text-foreground font-semibold"
                                                    : "bg-input_bg_2 border-input_bg_2 text-placeholder_color",
                                            ].join(" ")}
                                        >
                                            <span className="w-full truncate px-1">
                                                {joueur.pseudo}
                                                {joueur.uid === currentUserId && " (Moi)"}
                                            </span>

                                            {joueur.uid === hostId && (
                                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-input_bg bg-yellow-400 text-[8px] shadow-sm">
                                                    👑
                                                </span>
                                            )}
                                        </div>
                                    ))}

                                    {placesRestantes > 0 &&
                                        Array.from({ length: placesRestantes }).map((_, i) => (
                                            <div
                                                key={`empty-${i}`}
                                                className="flex h-12 w-full items-center justify-center rounded-[25px] border-2 border-dashed border-input_bg_2 bg-input_bg px-6 py-3 text-xs font-semibold text-placeholder_color"
                                            >
                                                ...
                                            </div>
                                        ))}
                                </>
                            )}
                        </div>
                    </div>

                    {isHost ? (
                        <Button
                            type="button"
                            onClick={handleStartGame}
                            variant="primary"
                            className="w-full rounded-[25px]"
                        >
                            COMMENCER
                        </Button>
                    ) : (
                        <div className="w-full select-none rounded-[25px] bg-input_bg_2 px-6 py-4 text-center text-xs font-semibold uppercase text-placeholder_color">
                            EN ATTENTE DE L&apos;HOTE
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}

export default function SalleAttentePage() {
    return (
        <Suspense fallback={<div>Chargement de la salle...</div>}>
            <SalleAttenteContent />
        </Suspense>
    );
}
