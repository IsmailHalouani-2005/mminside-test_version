"use client";

import { useEffect, useMemo, useState } from "react";

type Mode = "debut" | "timer";

type Props = {
    show?: boolean;
    mode?: Mode;
    startDate?: string;
    durationMinutes?: number;
};

function formatHHMMSS(totalSeconds: number) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function TempsRestant({
    show = true,
    mode = "timer",
    startDate,
    durationMinutes = 10,
}: Props) {
    const startMs = useMemo(
        () => (startDate ? new Date(startDate).getTime() : null),
        [startDate]
    );

    const [now, setNow] = useState(() => Date.now());
    const [endAtMs, setEndAtMs] = useState<number | null>(null);

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        if (mode !== "timer") return;

        const id = window.setTimeout(() => {
            setEndAtMs(Date.now() + durationMinutes * 60 * 1000);
        }, 0);

        return () => window.clearTimeout(id);
    }, [mode, durationMinutes]);

    if (!show) return null;

    const targetMs = mode === "debut" ? startMs : endAtMs;
    // Prevent rendering mismatch by showing fallback until mounted
    if (!isMounted) {
        return (
            <div className="flex justify-center">
                <div className="w-full">
                    <div className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-10 py-3 shadow-custom">
                        <span className=" text-content-main text-black">
                            {mode === "debut" ? "Début :" : "Temps restant :"}
                        </span>
                        <span className="ui-titleCountdown text-countdown_color">
                            --:--:--
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    const secondsLeft =
        targetMs == null ? 0 : Math.max(0, Math.floor((targetMs - now) / 1000));

    return (
        <div className="flex justify-center">
            <div className="w-full">
                <div className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-10 py-3 shadow-custom">
                    <span className=" text-content-main text-black">
                        {mode === "debut" ? "Début :" : "Temps restant :"}
                    </span>

                    <span className="ui-titleCountdown text-countdown_color">
                        {targetMs ? formatHHMMSS(secondsLeft) : "—"}
                    </span>
                </div>
            </div>
        </div>
    );
}

// si vous voulez définir un temps par level méttez :
// <TempsRestant show mode="timer" durationMinutes={10} />  // lvl 1
// <TempsRestant show mode="timer" durationMinutes={8} />   // lvl 2