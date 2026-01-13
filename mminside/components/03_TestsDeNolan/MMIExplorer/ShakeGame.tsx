"use client";

import React, { useState, useEffect } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';
import { Button } from '@/components/shared/Button';

const ROUNDS = [
    { id: 1, title: "Test 1 : Vitesse de scroll TikTok", icon: "📱", multiplier: 15 },
    { id: 2, title: "Test 2 : Vitesse de compilation Webpack", icon: "⚙️", multiplier: 10 },
    { id: 3, title: "Test 3 : Débit de la fibre du Crous", icon: "🐌", multiplier: 5 }
];

export default function ShakeGame() {
    const { goToNextStep } = useGameState();
    const [roundIndex, setRoundIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(10);
    const [isPlaying, setIsPlaying] = useState(false);
    const [totalScore, setTotalScore] = useState(0);
    const [gameFinished, setGameFinished] = useState(false);

    const currentRound = ROUNDS[roundIndex];

    // Timer Logic
    useEffect(() => {
        if (!isPlaying) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    endRound();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isPlaying]);

    // Motion Detection Logic (or Click Fallback)
    const handleShake = (acceleration: number) => {
        if (!isPlaying) return;
        setScore((prev) => prev + acceleration);
    };

    // Manual fallback for desktop testing
    const handleManualShake = () => {
        handleShake(5); // Simulate a shake
    };

    // Real device motion listener
    useEffect(() => {
        if (!isPlaying) return;

        const handleMotion = (event: DeviceMotionEvent) => {
            const acc = event.accelerationIncludingGravity;
            if (acc) {
                const totalAcc = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
                if (totalAcc > 5) { // Threshold
                    handleShake(1);
                }
            }
        };

        window.addEventListener('devicemotion', handleMotion);
        return () => window.removeEventListener('devicemotion', handleMotion);
    }, [isPlaying]);

    const startRound = () => {
        setScore(0);
        setTimeLeft(10);
        setIsPlaying(true);
    };

    const endRound = () => {
        setIsPlaying(false);
        setTotalScore((prev) => prev + score);

        if (roundIndex < ROUNDS.length - 1) {
            setTimeout(() => {
                setRoundIndex((prev) => prev + 1);
            }, 2000);
        } else {
            setGameFinished(true);
        }
    };

    if (gameFinished) {
        return (
            <DebugWrapper title="03.1 Résultat MMI Explorer" nextStep="03_TestsDeNolan_Imposteur">
                <div className="flex flex-col items-center gap-6 text-center animate-in fade-in zoom-in">
                    <div className="text-6xl">📊</div>
                    <h2 className="text-2xl font-bold">Résultat Final</h2>

                    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm">
                        <p className="text-gray-500 mb-2">Score de performance</p>
                        <div className="text-5xl font-black text-blue-600 mb-4">{Math.floor(totalScore)} pts</div>

                        <p className="text-sm text-gray-700 italic border-t pt-4">
                            "Pas mal... pour des premières années. Vous avez au moins le niveau pour scroller sans tendinite."
                        </p>
                    </div>

                    <Button onClick={() => goToNextStep('03_TestsDeNolan_Imposteur')}>
                        Passer à l'épreuve suivante
                    </Button>
                </div>
            </DebugWrapper>
        );
    }

    return (
        <DebugWrapper title="03.1 MMI Explorer" nextStep="03_TestsDeNolan_Imposteur">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full justify-center text-center">

                {/* Header */}
                <div className="flex flex-col items-center gap-2">
                    <span className="text-4xl animate-bounce">{currentRound.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{currentRound.title}</h3>
                    <p className="text-sm text-gray-500">Secouez pour charger la barre !</p>
                </div>

                {/* Game Area */}
                {!isPlaying && timeLeft === 10 ? (
                    <Button onClick={startRound} className="w-40 h-40 rounded-full text-xl animate-pulse shadow-xl border-4 border-white">
                        GO !
                    </Button>
                ) : (
                    <div className="w-full flex flex-col gap-4">
                        <div className="flex justify-between font-bold px-4">
                            <span className="text-red-500">⏳ {timeLeft}s</span>
                            <span className="text-blue-600">⚡ {Math.floor(score)}</span>
                        </div>

                        {/* Shake Button (Fallback) */}
                        <div
                            onClick={handleManualShake}
                            className="active:scale-95 transition-transform cursor-pointer select-none"
                        >
                            <div className="w-full h-8 bg-gray-200 rounded-full overflow-hidden border border-gray-300 relative">
                                <div
                                    className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-100 ease-out"
                                    style={{ width: `${Math.min(score * 2, 100)}%` }} // Visual scaling
                                />
                            </div>
                            <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">(Tapote ici si ça ne détecte pas)</p>
                        </div>
                    </div>
                )}

                {/* Round Indicator */}
                <div className="flex gap-2 mt-8">
                    {ROUNDS.map((r, i) => (
                        <div
                            key={r.id}
                            className={`h-2 w-8 rounded-full transition-colors ${i === roundIndex ? 'bg-blue-600' : 'bg-gray-200'}`}
                        />
                    ))}
                </div>

                <a
                    href="https://clic.pro/sae501/groupe2/MMI_explorer/MMIExplo_accumulate_point.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-[10px] text-gray-400 underline hover:text-gray-600"
                >
                    Lien de secours (Si ça ne marche pas)
                </a>

            </div>
        </DebugWrapper>
    );
}
