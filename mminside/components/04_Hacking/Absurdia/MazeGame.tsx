"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HomeView } from "@/app/Components/Absurdia/HomeView";
import { FormView } from "@/app/Components/Absurdia/FormView";
import { PopupItem } from "@/app/Components/Absurdia/PopupItem";
import { Overlay, Card, Button, Popup, Screen } from "@/app/Components/Absurdia/UI";
import { DebugWrapper } from "@/components/shared/DebugWrapper";

export default function AbsurdiaPage() {
    const router = useRouter();

    const POPUP_MSG = [
        "Mise à jour critique: 1% terminée.",
        "Erreur 418: je suis perdu.",
        "Si tu es perdu, appuie sur re-vérifier.",
        "Un problème est survenu. Les couleurs ne sont plus intuitive.",
        "Ton cerveau chauffe ? C’est normal.",
        "Connexion sécurisée : probablement.",
        "Remplir le formulaire, Ensuite appuyer sur re-vérifier et entrer le code pour prendre rendez vous",
    ];

    const POPUP_BG = [
        "var(--color-input_bg_2)",
        "var(--color-newRed)",
        "var(--color-newGreen)",
        "var(--color-newOrange)",
    ];

    const POPUP_PAD = 12;
    const POPUP_MAX_W = 320;

    function makeCaptcha(seed: number) {
        const chars = "Il1O0S5B8Z2";
        let s = "";
        for (let i = 0; i < 6; i++) s += chars[(i * 3 + seed) % chars.length];
        return s;
    }

    function clamp(n: number, min: number, max: number) {
        return Math.max(min, Math.min(max, n));
    }

    const [screen, setScreen] = useState<Screen>("home");
    const [agree, setAgree] = useState(false);
    const [cookieOpen, setCookieOpen] = useState(false);
    const [captchaOpen, setCaptchaOpen] = useState(false);
    const [formSent, setFormSent] = useState(false);
    const [userName, setUserName] = useState("");
    const [userTime, setUserTime] = useState("");

    const [captchaSeed, setCaptchaSeed] = useState(0);
    const captchaCode = useMemo(() => makeCaptcha(captchaSeed), [captchaSeed]);
    const [userCaptcha, setUserCaptcha] = useState("");

    const [popups, setPopups] = useState<Popup[]>([]);
    const popupRefs = useRef(new Map<string, HTMLDivElement | null>());

    const setPopupRef = (id: string) => (node: HTMLDivElement | null) => {
        popupRefs.current.set(id, node);
    };

    const spawnPopup = () => {
        const pid = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const popupW = Math.min(POPUP_MAX_W, vw - 24);

        const left = clamp(POPUP_PAD + Math.random() * (vw - popupW - POPUP_PAD * 2), POPUP_PAD, Math.max(POPUP_PAD, vw - popupW - POPUP_PAD));
        const top = clamp(POPUP_PAD + Math.random() * (vh - 160 - POPUP_PAD * 2), POPUP_PAD, Math.max(POPUP_PAD, vh - 160 - POPUP_PAD));

        const p: Popup = {
            id: pid,
            text: POPUP_MSG[(Math.random() * POPUP_MSG.length) | 0],
            bg: POPUP_BG[(Math.random() * POPUP_BG.length) | 0],
            top,
            left,
            rotate: -4 + ((Math.random() * 9) | 0),
        };

        setPopups((prev) => [...prev, p].slice(-6));
    };

    const reclampAllPopups = () => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        setPopups((prev) => {
            let changed = false;
            const next = prev.map((p) => {
                const el = popupRefs.current.get(p.id);
                if (!el) return p;

                const rect = el.getBoundingClientRect();
                let { left: newLeft, top: newTop } = p;

                if (rect.right > vw - POPUP_PAD) newLeft -= rect.right - (vw - POPUP_PAD);
                if (rect.left < POPUP_PAD) newLeft += POPUP_PAD - rect.left;
                if (rect.bottom > vh - POPUP_PAD) newTop -= rect.bottom - (vh - POPUP_PAD);
                if (rect.top < POPUP_PAD) newTop += POPUP_PAD - rect.top;

                if (Math.abs(newLeft - p.left) > 0.5 || Math.abs(newTop - p.top) > 0.5) {
                    changed = true;
                    return { ...p, left: newLeft, top: newTop };
                }
                return p;
            });
            return changed ? next : prev;
        });
    };

    useEffect(() => {
        if (screen !== "form" || !captchaOpen) return;
        const id = window.setInterval(() => setCaptchaSeed((s) => s + 1), 20000);
        return () => window.clearInterval(id);
    }, [screen, captchaOpen]);

    useEffect(() => {
        if (screen !== "form") return;
        const id = window.setInterval(spawnPopup, 5000);
        return () => window.clearInterval(id);
    }, [screen]);

    useLayoutEffect(() => {
        if (screen === "form" && popups.length > 0) reclampAllPopups();
    }, [screen, popups.length]);

    useEffect(() => {
        if (screen !== "form") return;
        const onResize = () => reclampAllPopups();
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [screen]);

    const handleCaptchaValidate = () => {
        if (formSent) {
            alert("formulaire déja envoyer ! maintenant ");
            return;
        }
        if (!userName.trim() || !userTime.trim()) {
            alert("Veuillez remplir tous les champs (Nom et Heure) !");
            return;
        }
        if (userCaptcha === captchaCode) {
            setCaptchaOpen(false);
            setCookieOpen(true);
            setFormSent(true);
            alert("Formulaire envoyé ! (maintenant essaye de sortir de cette page)");
        } else {
            alert("Code incorrect !");
        }
    };

    return (
        <DebugWrapper title="04.1 Absurdia Protocol" nextStep="04_Hacking_JacquotsBots">
        <main className="relative min-h-[100dvh] overflow-hidden bg-(--background) text-(--color-white)">

            {screen === "home" ? (
                <HomeView onStart={() => setScreen("form")} />
            ) : (
                <FormView
                    agree={agree}
                    setAgree={setAgree}
                    setCaptchaOpen={setCaptchaOpen}
                    setCookieOpen={setCookieOpen}
                    captchaCode={captchaCode}
                    userCaptcha={userCaptcha}
                    setUserCaptcha={setUserCaptcha}
                    onRefreshCaptcha={() => setCaptchaSeed((s) => s + 1)}
                    onValidateCaptcha={handleCaptchaValidate}
                    cookieOpen={cookieOpen}
                    captchaOpen={captchaOpen}
                    routerPush={router.push}
                    formSent={formSent}
                    userName={userName}
                    setUserName={setUserName}
                    userTime={userTime}
                    setUserTime={setUserTime}
                />
            )}

            {/* Popups Layer */}
            {screen === "form" && (
                <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden">
                    {popups.map((p) => (
                        <PopupItem key={p.id} popup={p} setRef={setPopupRef(p.id)} onClose={(id) => setPopups((prev) => prev.filter((x) => x.id !== id))} />
                    ))}
                </div>
            )}
        </main>
        </DebugWrapper>
    );
}
