"use client";

import { useEffect, useMemo, useState } from "react";
import { DebugWrapper } from "@/components/shared/DebugWrapper";
import { useGameState } from "@/hooks/useGameState";

type Popup = {
    id: string;
    text: string;
    top: number;
    rotate: number;
    jitterX: number;
    bg: string;
};

const RULE_COUNT = 24;

const POPUP_MSG = [
    "Mise à jour critique: 0% terminée.",
    "Erreur 418: je suis une théière.",
    "Ton mot de passe est presque bon (non).",
    "Un problème est survenu. Clique sur OK pour l'accepter.",
    "Ton téléphone chauffe ? C'est normal.",
    "Connexion sécurisée : probablement.",
];

const POPUP_BG = [
    "#6ec1e4",
    "#e74c3c",
    "#6ec17e",
    "#f5f5f5",
];

function makeCaptcha(seed: number) {
    const chars = "Il1O0S5B8Z2";
    let s = "";
    for (let i = 0; i < 6; i++) s += chars[(i * 3 + seed) % chars.length];
    return s;
}

export default function MazeGame() {
    const { goToNextStep } = useGameState();

    const [agree, setAgree] = useState(false);
    const [cookieOpen, setCookieOpen] = useState(true);
    const [captchaOpen, setCaptchaOpen] = useState(true);

    // Captcha auto
    const [captchaSeed, setCaptchaSeed] = useState(0);
    const captchaCode = useMemo(() => makeCaptcha(captchaSeed), [captchaSeed]);

    // Popups
    const [popups, setPopups] = useState<Popup[]>([]);

    useEffect(() => {
        if (!captchaOpen) return;

        const id = window.setInterval(() => {
            setCaptchaSeed((s) => s + 1);
        }, 2000);

        return () => window.clearInterval(id);
    }, [captchaOpen]);

    // Popups toutes les 5s, on garde les 6 dernières
    useEffect(() => {
        const id = window.setInterval(() => {
            const pid =
                typeof crypto !== "undefined" && "randomUUID" in crypto
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random()}`;

            const p: Popup = {
                id: pid,
                text: POPUP_MSG[(Math.random() * POPUP_MSG.length) | 0],
                bg: POPUP_BG[(Math.random() * POPUP_BG.length) | 0],
                top: (Math.random() * 180) | 0,
                rotate: -4 + ((Math.random() * 9) | 0),
                jitterX: -14 + ((Math.random() * 29) | 0),
            };

            setPopups((prev) => [...prev, p].slice(-6));
        }, 5000);

        return () => window.clearInterval(id);
    }, []);

    return (
        <DebugWrapper title="04.1 Absurdia Protocol" nextStep="04_Hacking_JacquotsBots">
            <div className="relative w-full min-h-[600px] overflow-hidden bg-gray-900 text-white rounded-custom">
                {/* Fond simple */}
                <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay">
                    <div className="absolute -top-10 left-6 h-56 w-56 bg-red-500 blur-3xl" />
                    <div className="absolute bottom-10 left-1/3 h-64 w-64 bg-green-500 blur-3xl" />
                </div>

                <section className="relative mt-3 px-3 pb-24 z-10">
                    {/* Header */}
                    <div className="pt-2 px-4">
                        <div className="flex items-start justify-between gap-2">
                            <h1 className="text-xl font-bold leading-none text-newGreen">
                                ABSURDIA
                            </h1>
                            <div className="text-[10px] opacity-70 mt-1 text-newGreen">
                                "La pire interface"
                            </div>
                        </div>
                        <div className="text-[15px] opacity-70 mt-1 text-newRed">
                            Objectif: réussir une action simple : sortir d'ici.
                        </div>
                    </div>

                    {/* Carte "form" courte */}
                    <div
                        className="mt-3 border p-3 rounded-custom"
                        style={{
                            backgroundColor: "#f5f5f5",
                            color: "#e74c3c",
                            borderColor: "#6ec1e4",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                        }}
                    >
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-[11px] opacity-80 mb-1">Mot de passe</label>
                                <input
                                    placeholder="8+ chars"
                                    className="w-full rounded-xl px-3 py-2 text-sm outline-none bg-white text-black"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] opacity-80 mb-1">Email</label>
                                <input
                                    defaultValue="exemple@exemple.com"
                                    className="w-full rounded-xl px-3 py-2 text-sm outline-none bg-white text-black"
                                />
                            </div>
                        </div>

                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setCaptchaOpen(true)}
                                className="rounded-xl px-3 py-2 text-sm border bg-white text-black"
                                style={{ borderColor: "#6ec1e4" }}
                                title="Recommencer une étape inutile"
                            >
                                Re-vérifier
                            </button>

                            <button
                                onClick={() => setAgree((v) => !v)}
                                className="rounded-xl px-3 py-2 text-sm border text-black"
                                style={{
                                    backgroundColor: agree ? "#e74c3c" : "#6ec17e",
                                    borderColor: "#6ec1e4",
                                }}
                            >
                                {agree ? "J'accepte" : "Je refuse"}
                            </button>
                        </div>
                    </div>

                    {/* Règlement */}
                    <div
                        className="mt-3 rounded-custom border p-3"
                        style={{
                            backgroundColor: "#e74c3c",
                            borderColor: "#6ec1e4",
                            color: "#000",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                        }}
                    >
                        <div className="text-[11px] opacity-80">Lis le règlement</div>
                        <div
                            className="mt-2 h-28 overflow-y-scroll rounded-xl border p-2 text-[11px] leading-5"
                            style={{
                                backgroundColor: "#6ec1e4",
                                borderColor: "#6ec17e",
                                color: "#000",
                            }}
                        >
                            {Array.from({ length: RULE_COUNT }).map((_, i) => (
                                <p key={i} className={i % 6 === 0 ? "opacity-60" : "opacity-80"}>
                                    {i % 9 === 0 ? "Tu as presque trouvé le bouton…" : "Lorem ipsum réglementaire, mais pas vraiment."}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Zone popups */}
                    <div className="relative mt-3 min-h-[220px] z-20 overflow-hidden">
                        {popups.map((p) => (
                            <div
                                key={p.id}
                                className="absolute max-w-xs rounded-custom border p-3 text-[11px]"
                                style={{
                                    top: p.top,
                                    left: "50%",
                                    width: "min(20rem, calc(100vw - 24px))",
                                    backgroundColor: p.bg,
                                    borderColor: "#000",
                                    color: "#000",
                                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                                    transform: `translateX(-50%) translateX(${p.jitterX}px) rotate(${p.rotate}deg)`,
                                }}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="font-semibold">Alerte inutile</div>
                                    <button
                                        className="h-6 w-6 border text-[10px] bg-white"
                                        style={{ borderColor: "#000", color: "#000" }}
                                        onClick={() => setPopups((prev) => prev.filter((x) => x.id !== p.id))}
                                        aria-label="Fermer popup"
                                        title="Fermer"
                                    >
                                        x
                                    </button>
                                </div>

                                <div className="mt-1 opacity-80">{p.text}</div>

                                <button
                                    className="mt-2 rounded-xl border px-3 py-1 text-[11px]"
                                    style={{
                                        backgroundColor: "#6ec17e",
                                        borderColor: "#000",
                                        color: "#000",
                                    }}
                                    onClick={() => alert("Action effectuée: rien n'a changé.")}
                                >
                                    OK
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Aide */}
                    <button
                        onClick={() => setCookieOpen(true)}
                        className="absolute top-2 right-3 z-20 border px-3 py-2 text-[11px] bg-white text-black"
                        style={{ borderColor: "#6ec1e4" }}
                    >
                        Aide
                    </button>
                </section>

                {/* Cookies */}
                {cookieOpen && (
                    <div className="absolute inset-x-0 bottom-0 z-50 p-3">
                        <div
                            className="relative rounded-custom border p-3 backdrop-blur"
                            style={{
                                backgroundColor: "#fff",
                                borderColor: "#e74c3c",
                                color: "#000",
                                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            }}
                        >
                            <div className="text-sm font-semibold">Cookies indispensables</div>

                            <div className="mt-1 text-[11px] opacity-80">
                                Refuser = accepter. Accepter = refuser. Appuyer sur{" "}
                                <button
                                    onClick={() => goToNextStep('04_Hacking_JacquotsBots')}
                                    style={{ color: "#000", textDecoration: "underline" }}
                                >
                                    CONTINUER
                                </button>
                                .
                            </div>

                            <button
                                onClick={() => setCookieOpen(false)}
                                className="absolute top-2 right-2 h-6 w-6 border text-[10px]"
                                style={{
                                    backgroundColor: "#6ec1e4",
                                    borderColor: "#000",
                                    color: "#000",
                                }}
                                aria-label="Fermer"
                                title="Fermer"
                            >
                                x
                            </button>

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => {
                                        setCookieOpen(false);
                                        setCaptchaOpen(true);
                                    }}
                                    className="rounded-xl border px-3 py-2 text-sm bg-white text-black"
                                    style={{ borderColor: "#000" }}
                                >
                                    Refuser
                                </button>
                                <button
                                    onClick={() => {
                                        setCookieOpen(false);
                                        setCaptchaOpen(true);
                                    }}
                                    className="rounded-xl border px-3 py-2 text-sm text-black"
                                    style={{ backgroundColor: "#e74c3c", borderColor: "#000" }}
                                >
                                    Accepter
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Captcha */}
                {captchaOpen && (
                    <div className="absolute inset-0 z-40 flex items-center justify-center p-4">
                        <div
                            className="relative w-full max-w-sm rounded-custom border p-3 backdrop-blur"
                            style={{
                                backgroundColor: "#6ec1e4",
                                borderColor: "#6ec17e",
                                color: "#000",
                                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            }}
                        >
                            <div className="text-sm font-semibold text-red-600">
                                Vérification de sécurité
                            </div>

                            <div className="text-[11px] opacity-80 mt-1">
                                Recopie le code: <span className="font-mono">{captchaCode}</span>
                                <span className="opacity-60"> (il change toutes les 2s)</span>
                            </div>

                            <div className="mt-2 flex items-center gap-2">
                                <input
                                    placeholder="Code"
                                    className="flex-1 rounded-xl border px-3 py-2 text-sm outline-none"
                                    style={{
                                        backgroundColor: "#e74c3c",
                                        borderColor: "#000",
                                        color: "#000",
                                    }}
                                />
                                <button
                                    className="rounded-xl border px-3 py-2 text-sm bg-white text-black"
                                    style={{ borderColor: "#000" }}
                                    onClick={() => setCaptchaSeed((s) => s + 1)}
                                    title="Rafraîchir tout de suite"
                                >
                                    ↻
                                </button>
                            </div>

                            <button
                                className="mt-3 w-full rounded-xl border px-3 py-2 text-sm disabled:opacity-40 text-black"
                                style={{
                                    backgroundColor: agree ? "#e74c3c" : "#6ec17e",
                                    borderColor: "#000",
                                }}
                                disabled={!agree}
                                onClick={() => setCaptchaOpen(false)}
                                title={!agree ? "Active d'abord J'accepte" : "Valider"}
                            >
                                Valider (désactivé tant que &quot;J&apos;accepte&quot;)
                            </button>

                            <button
                                onClick={() => {
                                    setCaptchaOpen(false);
                                    setCookieOpen(true);
                                }}
                                className="absolute -top-3 -right-2 h-10 w-10 border text-xs bg-white text-black"
                                style={{ borderColor: "#000" }}
                                aria-label="Fermer"
                                title="Fermer"
                            >
                                fermer
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </DebugWrapper >
    );
}
