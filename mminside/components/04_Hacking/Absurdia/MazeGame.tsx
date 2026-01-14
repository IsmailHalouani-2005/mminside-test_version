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
    "var(--color-main)",
    "var(--color-newRed)",
    "var(--color-newGreen)",
    "var(--color-input_bg)",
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
            <main className="relative min-h-[500px] overflow-hidden bg-background text-white rounded-custom" style={{ backgroundColor: "var(--background)" }}>
                {/* Fond simple */}
                <div className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay">
                    <div className="absolute -top-10 left-6 h-56 w-56 bg-newRed blur-3xl" style={{ backgroundColor: "var(--color-newRed)" }} />
                    <div className="absolute bottom-10 left-1/3 h-64 w-64 bg-newGreen blur-3xl" style={{ backgroundColor: "var(--color-newGreen)" }} />
                </div>

                <section className="relative mt-3 px-3 pb-24 z-10">
                    {/* Header */}
                    <div className="pt-2 px-4">
                        <div className="flex items-start justify-between gap-2">
                            <h1 className="text-xl font-bold leading-none" style={{ color: "var(--color-main)" }}>
                                ABSURDIA
                            </h1>
                            <div className="text-[10px] opacity-70 mt-1" style={{ color: "var(--color-newGreen)" }}>
                                "La pire interface"
                            </div>
                        </div>
                        <div className="text-[15px] opacity-70 mt-1" style={{ color: "var(--color-newRed)" }}>
                            Objectif: réussir une action simple : sortir d'ici.
                        </div>
                    </div>

                    {/* Carte "form" courte */}
                    <div
                        className="mt-3 border p-3 rounded-custom"
                        style={{
                            backgroundColor: "var(--color-input_bg)",
                            color: "var(--color-newRed)",
                            borderColor: "var(--color-main)",
                            boxShadow: "var(--shadow-custom)",
                        }}
                    >
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-[11px] opacity-80 mb-1">Mot de passe</label>
                                <input
                                    placeholder="8+ chars"
                                    className="w-full rounded-xl px-3 py-2 text-sm outline-none"
                                    style={{ backgroundColor: "var(--color-white)", color: "var(--color-black)" }}
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] opacity-80 mb-1">Email</label>
                                <input
                                    defaultValue="exemple@exemple.com"
                                    className="w-full rounded-xl px-3 py-2 text-sm outline-none"
                                    style={{ backgroundColor: "var(--color-white)", color: "var(--color-black)" }}
                                />
                            </div>
                        </div>

                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setCaptchaOpen(true)}
                                className="rounded-xl px-3 py-2 text-sm border"
                                style={{
                                    backgroundColor: "var(--color-white)",
                                    borderColor: "var(--color-main)",
                                    color: "var(--color-black)",
                                }}
                                title="Recommencer une étape inutile"
                            >
                                Re-vérifier
                            </button>

                            <button
                                onClick={() => setAgree((v) => !v)}
                                className="rounded-xl px-3 py-2 text-sm border"
                                style={{
                                    backgroundColor: agree ? "var(--color-newRed)" : "var(--color-newGreen)",
                                    borderColor: "var(--color-main)",
                                    color: "var(--color-black)",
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
                            backgroundColor: "var(--color-newRed)",
                            borderColor: "var(--color-main)",
                            color: "var(--color-black)",
                            boxShadow: "var(--shadow-custom)",
                        }}
                    >
                        <div className="text-[11px] opacity-80">Lis le règlement</div>
                        <div
                            className="mt-2 h-28 overflow-y-scroll rounded-xl border p-2 text-[11px] leading-5"
                            style={{
                                backgroundColor: "var(--color-main)",
                                borderColor: "var(--color-newGreen)",
                                color: "var(--color-black)",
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
                                    borderColor: "var(--color-black)",
                                    color: "var(--color-black)",
                                    boxShadow: "var(--shadow-custom)",
                                    transform: `translateX(-50%) translateX(${p.jitterX}px) rotate(${p.rotate}deg)`,
                                }}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="font-semibold">Alerte inutile</div>
                                    <button
                                        className="h-6 w-6 border text-[10px]"
                                        style={{
                                            backgroundColor: "var(--color-white)",
                                            borderColor: "var(--color-black)",
                                            color: "var(--color-black)",
                                        }}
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
                                        backgroundColor: "var(--color-newGreen)",
                                        borderColor: "var(--color-black)",
                                        color: "var(--color-black)",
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
                        className="absolute top-2 right-3 z-20 border px-3 py-2 text-[11px]"
                        style={{
                            backgroundColor: "var(--color-white)",
                            borderColor: "var(--color-main)",
                            color: "var(--color-black)",
                        }}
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
                                backgroundColor: "var(--color-white)",
                                borderColor: "var(--color-newRed)",
                                color: "var(--color-black)",
                                boxShadow: "var(--shadow-custom)",
                            }}
                        >
                            <div className="text-sm font-semibold">Cookies indispensables</div>

                            <div className="mt-1 text-[11px] opacity-80">
                                Refuser = accepter. Accepter = refuser. Appuyer sur{" "}
                                <button
                                    onClick={() => goToNextStep('04_Hacking_JacquotsBots')}
                                    style={{ color: "var(--color-black)", textDecoration: "underline" }}
                                >
                                    CONTINUER
                                </button>
                                .
                            </div>

                            <button
                                onClick={() => setCookieOpen(false)}
                                className="absolute top-2 right-2 h-6 w-6 border text-[10px]"
                                style={{
                                    backgroundColor: "var(--color-main)",
                                    borderColor: "var(--color-black)",
                                    color: "var(--color-black)",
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
                                    className="rounded-xl border px-3 py-2 text-sm"
                                    style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-black)", color: "var(--color-black)" }}
                                >
                                    Refuser
                                </button>
                                <button
                                    onClick={() => {
                                        setCookieOpen(false);
                                        setCaptchaOpen(true);
                                    }}
                                    className="rounded-xl border px-3 py-2 text-sm"
                                    style={{ backgroundColor: "var(--color-newRed)", borderColor: "var(--color-black)", color: "var(--color-black)" }}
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
                                backgroundColor: "var(--color-main)",
                                borderColor: "var(--color-newGreen)",
                                color: "var(--color-black)",
                                boxShadow: "var(--shadow-custom)",
                            }}
                        >
                            <div className="text-sm font-semibold" style={{ color: "var(--color-newRed)" }}>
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
                                        backgroundColor: "var(--color-newRed)",
                                        borderColor: "var(--color-black)",
                                        color: "var(--color-black)",
                                    }}
                                />
                                <button
                                    className="rounded-xl border px-3 py-2 text-sm"
                                    style={{
                                        backgroundColor: "var(--color-white)",
                                        borderColor: "var(--color-black)",
                                        color: "var(--color-black)",
                                    }}
                                    onClick={() => setCaptchaSeed((s) => s + 1)}
                                    title="Rafraîchir tout de suite"
                                >
                                    ↻
                                </button>
                            </div>

                            <button
                                className="mt-3 w-full rounded-xl border px-3 py-2 text-sm disabled:opacity-40"
                                style={{
                                    backgroundColor: agree ? "var(--color-newRed)" : "var(--color-newGreen)",
                                    borderColor: "var(--color-black)",
                                    color: "var(--color-black)",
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
                                className="absolute -top-3 -right-2 h-10 w-10 border text-xs"
                                style={{ backgroundColor: "var(--color-white)", borderColor: "var(--color-black)", color: "var(--color-black)" }}
                                aria-label="Fermer"
                                title="Fermer"
                            >
                                fermer
                            </button>
                        </div>
                    </div>
                )}
            </main>
        </DebugWrapper>
    );
}
