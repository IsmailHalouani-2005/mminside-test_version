// components/Loader.tsx
"use client";

import { useEffect, useState } from "react";

export default function Loader() {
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
        }, 60);

        return () => clearInterval(interval);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#F4F4F4] px-4">
            {/* { MMInside } */}
            <div className="mb-12 text-9xl font-mono font-bold text-[#FFB8B8] opacity-80 text-center">
                <span className="inline-block animate-pulse-brace-1">{`{`}</span>
                <span className="inline-block animate-pulse-brace-2">{`}`}</span>
            </div>

            {/* Barre de progression (mobile width) */}
            <div className="w-64 max-w-full mt-12 h-4 rounded-full bg-white border overflow-hidden ">
                <div
                    className="h-full bg-[#FFB8B8] transition-[width] duration-120 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
