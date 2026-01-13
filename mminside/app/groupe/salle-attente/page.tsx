"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/app/Components/Layouts/--Navbar";
import { rtdb } from "@/app/lib/firebase";
import { ref, onValue } from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { cleanInactivePlayers, keepAlive, startGame, updateTeamName } from "@/app/lib/game";
import { Button } from "@/app/Components/Input/Button";
import { InputText } from "@/app/Components/Input/InputText";
import { TempsRestant } from "@/app/Components/TempsRestant";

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

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user) setCurrentUserUid(user.uid);
        });
        return () => unsubscribeAuth();
    }, [auth]);

    useEffect(() => {
        if (!code) return;

        const roomRef = ref(rtdb, `rooms/${code}`);

        const unsubscribeRoom = onValue(roomRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.val();

                if (data.status === "INGAME" && data.currentStep > 0) {
                    router.push(`/pages/PageOutils?code=${code}`);
                    return;
                }

                setHostId(data.hostId);
                if (data.teamName && data.teamName !== teamName) {
                    setTeamName(data.teamName);
                }

                const playersData = data.players || {};
                const playersArray: Player[] = Object.entries(playersData).map(
                    ([key, value]: [string, any]) => ({
                        uid: key,
                        pseudo: value.pseudo,
                        isReady: true,
                        isOnline: value.isOnline,
                    })
                );

                setPlayersList(playersArray);
            } else {
                setPlayersList([]);
            }
            setLoading(false);
        });

        return () => unsubscribeRoom();
    }, [code, router]);

    useEffect(() => {
        if (code && currentUserUid) keepAlive(code);
    }, [code, currentUserUid]);

    useEffect(() => {
        if (!code || !hostId || currentUserUid !== hostId) return;
        const interval = setInterval(() => cleanInactivePlayers(code), 60 * 1000);
        return () => clearInterval(interval);
    }, [code, hostId, currentUserUid]);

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
        <main className="flex min-h-screen flex-col bg-background text-foreground">
            <Navbar prenom={prenomUrl} showHome={false} showPlay={true} showChat={false} />
            <TempsRestant show mode="debut" startDate="2026-01-20T13:30:00+01:00" />

            <section className="flex flex-1 items-center justify-center px-6">
                <div className="flex w-full max-w-xs flex-col items-center gap-8">
                    {/* Nom d'équipe + Code */}
                    <div className="flex w-full items-stretch gap-3">
                        <InputText
                            disabled={!isHost}
                            type="text"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            onBlur={handleTeamNameBlur}
                            placeholder="Nom de l'équipe"
                            className="flex-1 rounded-[25px] bg-input_bg px-6 py-4 text-center text-sm text-foreground shadow-md outline-none placeholder:text-placeholder_color"
                        />

                        <div className="flex w-28 items-center justify-center rounded-[25px] bg-main px-4 py-4 text-xs font-semibold tracking-[0.08em] text-foreground shadow-md">
                            {code || "..."}
                        </div>
                    </div>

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
                                    La room semble vide...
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
                                                {joueur.uid === currentUserUid && " (Moi)"}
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
