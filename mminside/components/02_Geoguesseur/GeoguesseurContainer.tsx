"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';

// Types
type GameScreen = 'start' | 'geo' | 'wait' | 'gyro' | 'final';

interface ObstacleData {
    id: string;
    x: number;
    dir: number;
    top: number;
    speed: number;
}

export default function GeoguesseurContainer() {
    // Game state
    const [currentScreen, setCurrentScreen] = useState<GameScreen>('start');
    const [currentWord, setCurrentWord] = useState('---');
    const [groupProgress, setGroupProgress] = useState(0);
    const [showChefPanel, setShowChefPanel] = useState(false);

    // Gyro game state
    const [gameActive, setGameActive] = useState(false);
    const [currentLetterIdx, setCurrentLetterIdx] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [holdTime, setHoldTime] = useState(0);
    const [flashRed, setFlashRed] = useState(false);

    // Ball and target positions
    const [ballPos, setBallPos] = useState({ x: 0, y: 0 });
    const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });
    const [obstacles, setObstacles] = useState<ObstacleData[]>([
        { id: 'obs1', x: 0, dir: 1, top: 80, speed: 2.5 },
        { id: 'obs2', x: 100, dir: -1, top: 160, speed: 3.5 },
        { id: 'obs3', x: 50, dir: 1, top: 240, speed: 2.0 }
    ]);

    // Refs
    const arenaRef = useRef<HTMLDivElement>(null);
    const ballRef = useRef<HTMLDivElement>(null);
    const accelRef = useRef({ x: 0, y: 0 });
    const gameLoopRef = useRef<number | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Words for the game
    const WORDS = ["HYDRO", "OXFORD", "ALPES", "TECH"];

    // === SCREEN TRANSITIONS ===
    const goToGeo = () => setCurrentScreen('geo');

    const getWord = () => {
        const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
        setCurrentWord(randomWord);
        setCurrentScreen('wait');

        // Simulate group progression
        let count = 0;
        const interval = setInterval(() => {
            count++;
            setGroupProgress(count);
            if (count >= 4) {
                clearInterval(interval);
                setShowChefPanel(true);
            }
        }, 1000);
    };

    // === GYRO GAME LOGIC ===
    const setupLevel = useCallback((newTarget: boolean) => {
        if (!arenaRef.current) return;
        const arena = arenaRef.current;

        if (newTarget) {
            const newTargetPos = {
                x: Math.random() * (arena.clientWidth - 60),
                y: Math.random() * (arena.clientHeight - 60)
            };
            setTargetPos(newTargetPos);
        }

        setBallPos({
            x: arena.clientWidth / 2 - 12,
            y: arena.clientHeight - 30
        });
        setHoldTime(0);
    }, []);

    const initGyro = useCallback(() => {
        setCurrentScreen('gyro');
        setGameActive(true);
        setCurrentLetterIdx(0);
        setTimeLeft(60);
        setHoldTime(0);

        // Reset obstacles
        setObstacles([
            { id: 'obs1', x: 0, dir: 1, top: 80, speed: 2.5 },
            { id: 'obs2', x: 100, dir: -1, top: 160, speed: 3.5 },
            { id: 'obs3', x: 50, dir: 1, top: 240, speed: 2.0 }
        ]);

        // Setup gyroscope
        if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
            const handleOrientation = (e: DeviceOrientationEvent) => {
                if (e.gamma !== null && e.beta !== null) {
                    accelRef.current = {
                        x: e.gamma * 0.7,
                        y: e.beta * 0.7
                    };
                }
            };

            // @ts-ignore - requestPermission may not exist on all devices
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                // @ts-ignore
                DeviceOrientationEvent.requestPermission().then((response: string) => {
                    if (response === 'granted') {
                        window.addEventListener('deviceorientation', handleOrientation);
                    }
                });
            } else {
                window.addEventListener('deviceorientation', handleOrientation);
            }
        }

        // Fallback for desktop: use mouse/touch
        const handleMouseMove = (e: MouseEvent) => {
            if (!arenaRef.current) return;
            const rect = arenaRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            accelRef.current = {
                x: (e.clientX - centerX) * 0.05,
                y: (e.clientY - centerY) * 0.05
            };
        };

        window.addEventListener('mousemove', handleMouseMove);

        setTimeout(() => setupLevel(true), 100);
    }, [setupLevel]);

    // Timer effect
    useEffect(() => {
        if (gameActive && currentScreen === 'gyro') {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        setGameActive(false);
                        setCurrentScreen('start');
                        return 60;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [gameActive, currentScreen]);

    // Game loop
    useEffect(() => {
        if (!gameActive || currentScreen !== 'gyro') {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
            return;
        }

        const gameLoop = () => {
            if (!arenaRef.current || !gameActive) return;
            const arena = arenaRef.current;

            // Update ball position
            setBallPos(prev => ({
                x: Math.max(0, Math.min(arena.clientWidth - 24, prev.x + accelRef.current.x)),
                y: Math.max(0, Math.min(arena.clientHeight - 24, prev.y + accelRef.current.y))
            }));

            // Update obstacles
            const diff = 1 + (currentLetterIdx * 0.3);
            setObstacles(prevObs =>
                prevObs.map(obs => {
                    let speed = obs.speed * diff;

                    // Slow down near target
                    if (obs.x + 80 > targetPos.x && obs.x < targetPos.x + 60 &&
                        obs.top + 15 > targetPos.y && obs.top < targetPos.y + 60) {
                        speed *= 0.4;
                    }

                    let newX = obs.x + speed * obs.dir;
                    let newDir = obs.dir;

                    if (newX > arena.clientWidth - 80 || newX < 0) {
                        newDir *= -1;
                    }

                    return { ...obs, x: newX, dir: newDir };
                })
            );

            gameLoopRef.current = requestAnimationFrame(gameLoop);
        };

        gameLoopRef.current = requestAnimationFrame(gameLoop);

        return () => {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [gameActive, currentScreen, currentLetterIdx, targetPos]);

    // Collision detection and hold time
    useEffect(() => {
        if (!gameActive || currentScreen !== 'gyro') return;

        // Check collision with obstacles
        obstacles.forEach(obs => {
            const obsLeft = obs.x;
            const obsRight = obs.x + 80;
            const obsTop = obs.top;
            const obsBottom = obs.top + 15;

            const ballLeft = ballPos.x;
            const ballRight = ballPos.x + 24;
            const ballTop = ballPos.y;
            const ballBottom = ballPos.y + 24;

            const collision = !(ballRight < obsLeft || ballLeft > obsRight ||
                ballBottom < obsTop || ballTop > obsBottom);

            if (collision) {
                setFlashRed(true);
                setTimeout(() => setFlashRed(false), 200);
                setCurrentLetterIdx(0);
                setupLevel(false);
            }
        });

        // Check if ball is in target
        const dist = Math.hypot(
            ballPos.x - (targetPos.x + 18),
            ballPos.y - (targetPos.y + 18)
        );

        if (dist < 35) {
            setHoldTime(prev => {
                const newHold = prev + 1;
                if (newHold >= 80) {
                    const nextIdx = currentLetterIdx + 1;
                    if (nextIdx >= currentWord.length) {
                        setGameActive(false);
                        setCurrentScreen('final');
                    } else {
                        setCurrentLetterIdx(nextIdx);
                        setupLevel(true);
                    }
                    return 0;
                }
                return newHold;
            });
        } else {
            setHoldTime(prev => Math.max(0, prev - 2));
        }
    }, [ballPos, obstacles, targetPos, currentLetterIdx, currentWord, gameActive, currentScreen, setupLevel]);

    // Restart game
    const restartGame = () => {
        setCurrentScreen('start');
        setCurrentWord('---');
        setGroupProgress(0);
        setShowChefPanel(false);
        setGameActive(false);
        setCurrentLetterIdx(0);
        setTimeLeft(60);
        setHoldTime(0);
    };

    return (
        <DebugWrapper title="02. GeoGuesseur IUT" nextStep="03_TestsDeNolan_Intro">
            <div className={`flex flex-col items-center w-full max-w-sm min-h-[500px] gap-4 transition-colors duration-200 ${flashRed ? 'bg-red-100' : ''}`}>

                {/* === ÉCRAN START === */}
                {currentScreen === 'start' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center animate-in fade-in duration-300 p-4">
                        <div className="text-6xl">🏫</div>
                        <h2 className="text-2xl font-bold text-gray-800">Bienvenue à l&apos;IUT</h2>
                        <p className="text-gray-600">Scannez la carte NFC au secrétariat pour recevoir votre mission.</p>
                        <div
                            onClick={goToGeo}
                            className="border-3 border-dashed border-gray-300 p-6 rounded-2xl cursor-pointer transition-all hover:border-blue-500 hover:bg-blue-50 flex flex-col items-center gap-3"
                        >
                            <div className="text-5xl opacity-50">📲</div>
                            <span className="text-sm text-gray-500 font-medium">[ SIMULER SCAN NFC SECRÉTARIAT ]</span>
                        </div>
                    </div>
                )}

                {/* === ÉCRAN GEO === */}
                {currentScreen === 'geo' && (
                    <div className="flex flex-col items-center gap-4 h-full text-center animate-in fade-in duration-300 p-4">
                        <h3 className="text-xl font-bold text-gray-800">🗺️ Mission GeoGuesser</h3>
                        <p className="text-gray-600">Retrouvez ce lieu dans l&apos;IUT :</p>

                        {/* Photo placeholder */}
                        <div className="w-full h-44 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center text-gray-600 font-bold shadow-inner">
                            📍 PHOTO DU LIEU #1
                        </div>

                        <p className="text-sm text-gray-500">
                            Une fois sur place, scannez la borne NFC pour obtenir votre mot.
                        </p>

                        <div
                            onClick={getWord}
                            className="w-full border-3 border-dashed border-gray-300 p-5 rounded-2xl cursor-pointer transition-all hover:border-green-500 hover:bg-green-50 flex flex-col items-center gap-2"
                        >
                            <div className="text-4xl">📍</div>
                            <span className="text-sm text-gray-500 font-medium">[ SIMULER SCAN SUR PLACE ]</span>
                        </div>
                    </div>
                )}

                {/* === ÉCRAN WAIT === */}
                {currentScreen === 'wait' && (
                    <div className="flex flex-col items-center gap-5 h-full text-center animate-in fade-in duration-300 p-4">
                        <h3 className="text-xl font-bold text-gray-800">✅ Mot trouvé !</h3>

                        {/* Word badge */}
                        <div className="bg-slate-800 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg">
                            {currentWord}
                        </div>

                        <hr className="w-full border-gray-200" />

                        <p className="text-gray-600">En attente des 3 autres équipiers...</p>

                        <div className="text-sm text-gray-500 font-medium bg-gray-100 px-4 py-2 rounded-full">
                            Chargement du puzzle : {groupProgress} / 4
                        </div>

                        {/* Chef Panel */}
                        {showChefPanel && (
                            <div className="w-full border-t border-gray-200 pt-4 mt-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <p className="text-sm font-bold text-gray-700 mb-3">👑 Panel Chef de Groupe</p>
                                <Button onClick={initGyro} variant="primary" className="w-full bg-green-600 hover:bg-green-700">
                                    🎮 LANCER LE DÉFI FINAL
                                </Button>
                            </div>
                        )}
                    </div>
                )}

                {/* === ÉCRAN GYRO === */}
                {currentScreen === 'gyro' && (
                    <div className="flex flex-col items-center gap-3 h-full w-full animate-in fade-in duration-300 p-2">
                        {/* Header */}
                        <div className="w-full flex justify-between items-center px-2">
                            <span className="text-red-500 font-bold text-lg">{timeLeft}s</span>
                            <span className="text-gray-600 font-medium">
                                Lettre: <span className="font-bold text-blue-600">{currentWord[currentLetterIdx] || '-'}</span>
                            </span>
                        </div>

                        {/* Arena */}
                        <div
                            ref={arenaRef}
                            className="w-full h-80 bg-gray-900 relative rounded-xl overflow-hidden border-2 border-gray-600 shadow-xl"
                        >
                            {/* Target */}
                            <div
                                className="w-16 h-16 border-2 border-dashed border-green-500 rounded-full absolute bg-green-500/10"
                                style={{ left: targetPos.x, top: targetPos.y }}
                            />

                            {/* Ball */}
                            <div
                                ref={ballRef}
                                className="w-6 h-6 rounded-full absolute z-10"
                                style={{
                                    left: ballPos.x,
                                    top: ballPos.y,
                                    background: 'radial-gradient(circle at 7px 7px, #fff, #3b82f6)',
                                    boxShadow: '0 0 10px #3b82f6'
                                }}
                            />

                            {/* Obstacles */}
                            {obstacles.map(obs => (
                                <div
                                    key={obs.id}
                                    className="absolute bg-red-500 rounded-sm z-5"
                                    style={{
                                        width: 80,
                                        height: 15,
                                        left: obs.x,
                                        top: obs.top,
                                        boxShadow: '0 0 8px rgba(239, 68, 68, 0.5)'
                                    }}
                                />
                            ))}
                        </div>

                        {/* Progress bar */}
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 transition-all duration-100"
                                style={{ width: `${(holdTime / 80) * 100}%` }}
                            />
                        </div>

                        <p className="text-xs text-gray-500 text-center">
                            Inclinez votre téléphone pour stabiliser chaque lettre !<br />
                            <span className="text-gray-400">(Sur desktop : bougez la souris)</span>
                        </p>
                    </div>
                )}

                {/* === ÉCRAN FINAL === */}
                {currentScreen === 'final' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center animate-in fade-in zoom-in duration-300 p-4">
                        <h1 className="text-3xl font-bold text-green-600">🎉 Gagné !</h1>
                        <p className="text-gray-600">Votre lettre de code est :</p>

                        <div className="text-7xl font-black text-slate-800">
                            K
                        </div>

                        <p className="text-gray-500">Transmettez-la au chef de groupe.</p>

                        <Button onClick={restartGame} variant="secondary" className="w-full">
                            Recommencer
                        </Button>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
