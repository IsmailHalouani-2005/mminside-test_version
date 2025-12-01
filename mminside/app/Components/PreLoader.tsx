// components/PreLoader.tsx
"use client";

import { useEffect, useState } from "react";

export default function PreLoader() {
    const [progress, setProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsLoading(false);
                    return 100;
                }
                return prev + 4; // un peu plus rapide sur mobile
            });
        }, 40);

        return () => clearInterval(interval);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="flex h-screen w-screen flex-col items-center justify-center bg-black px-4">
            {/* { MMInside } */}
            <div className="mb-12 text-8xl font-mono font-bold text-white opacity-80 text-center">
                <span className="inline-block animate-pulse-brace-1">{`{`}</span>
                <span className="inline-block animate-pulse-brace-2">{`}`}</span>
            </div>

            {/* Barre de progression (mobile width) */}
            <div className="w-64 max-w-full h-2 rounded-full bg-white border overflow-hidden">
                <div
                    className="h-full bg-emerald-400 transition-[width] duration-120 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
