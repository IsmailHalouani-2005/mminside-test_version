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
    // === CAMERA TEST STATE ===
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    // === CAMERA FUNCTIONS ===
    const startCamera = async () => {
        try {
            setCameraError(null);

            // Demander l'accès à la caméra arrière
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' },
                audio: false
            });

            streamRef.current = stream;
            setIsCameraActive(true);

        } catch (err) {
            console.error("Erreur caméra:", err);
            if (err instanceof Error) {
                if (err.name === 'NotAllowedError') {
                    setCameraError("Permission caméra refusée. Autorisez l'accès dans les paramètres.");
                } else if (err.name === 'NotFoundError') {
                    setCameraError("Aucune caméra détectée sur cet appareil.");
                } else {
                    setCameraError(`Erreur: ${err.message}`);
                }
            } else {
                setCameraError("Erreur inconnue lors de l'accès à la caméra.");
            }
        }
    };

    // Assigner le stream à la vidéo quand il devient disponible
    useEffect(() => {
        if (isCameraActive && streamRef.current && videoRef.current) {
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.play().catch(err => {
                console.error("Erreur lecture vidéo:", err);
            });
        }
    }, [isCameraActive]);

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsCameraActive(false);
    };

    // Cleanup caméra on unmount
    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, []);

    // === GYRO GAME STATE ===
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

    // Refs for gyro game
    const arenaRef = useRef<HTMLDivElement>(null);
    const ballRef = useRef<HTMLDivElement>(null);
    const accelRef = useRef({ x: 0, y: 0 });
    const gameLoopRef = useRef<number | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Words for the game
    const WORDS = ["HYDRO", "OXFORD", "ALPES", "TECH"];

    // === SCREEN TRANSITIONS ===
    const handleScanSecretariat = (result: string) => {
        console.log("Scan secrétariat:", result);
        setCurrentScreen('geo');
    };

    const handleScanLieu = (result: string) => {
        const word = result === 'SKIP' ? WORDS[Math.floor(Math.random() * WORDS.length)] : result.toUpperCase();
        setCurrentWord(word);
        setCurrentScreen('wait');
        simulateGroupProgression();
    };

    const simulateGroupProgression = () => {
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
            const diff = 1 + (currentLetterIdx * 0.4);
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

                {/* === ÉCRAN START : Secrétariat === */}
                {currentScreen === 'start' && (
                    <div className="flex flex-col items-center justify-center gap-5 h-full text-center animate-in fade-in duration-300 p-4">
                        <div className="text-5xl">🏫</div>
                        <h2 className="text-2xl font-bold text-gray-800">Secrétariat IUT</h2>
                        <p className="text-gray-600 text-sm">
                            Scannez le code NFC au secrétariat pour obtenir la localisation.
                        </p>

                        {/* Zone de test caméra - vidéo toujours présente dans le DOM */}
                        <div className="w-full bg-gray-900 rounded-xl overflow-hidden border-2 border-gray-600 relative h-48">
                            {/* Vidéo TOUJOURS dans le DOM pour que la ref soit disponible */}
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className={`w-full h-full object-cover ${isCameraActive ? 'block' : 'hidden'}`}
                            />

                            {/* Badge LIVE */}
                            {isCameraActive && (
                                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                                    ● LIVE
                                </div>
                            )}

                            {/* Message quand caméra inactive */}
                            {!isCameraActive && (
                                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                                    <span className="text-4xl">📷</span>
                                    <span className="text-gray-400 text-sm">Caméra inactive</span>
                                </div>
                            )}
                        </div>

                        {/* Message d'erreur caméra */}
                        {cameraError && (
                            <p className="text-red-500 text-xs bg-red-50 px-3 py-2 rounded-lg">
                                ⚠️ {cameraError}
                            </p>
                        )}

                        {/* Boutons de test caméra */}
                        <div className="flex gap-2 w-full">
                            {!isCameraActive ? (
                                <Button
                                    onClick={startCamera}
                                    variant="primary"
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm"
                                >
                                    � Tester la Caméra
                                </Button>
                            ) : (
                                <Button
                                    onClick={stopCamera}
                                    variant="danger"
                                    className="flex-1 text-sm"
                                >
                                    ⏹️ Arrêter
                                </Button>
                            )}
                        </div>

                        {/* Zone de simulation NFC */}
                        <div
                            onClick={() => {
                                stopCamera();
                                handleScanSecretariat('SECRÉTARIAT_OK');
                            }}
                            className="w-full py-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:border-green-500 hover:bg-green-50"
                        >
                            <span className="text-3xl">📲</span>
                            <span className="text-sm text-gray-600 font-medium">
                                Continuer sans scanner
                            </span>
                        </div>
                    </div>
                )}

                {/* === ÉCRAN GEO : Mission GeoGuesser === */}
                {currentScreen === 'geo' && (
                    <div className="flex flex-col items-center gap-4 h-full text-center animate-in fade-in duration-300 p-4">
                        <h3 className="text-xl font-bold text-gray-800">🗺️ Mission GeoGuesser</h3>
                        <p className="text-gray-600">
                            Lieu trouvé : <strong className="text-blue-600">Bâtiment A - Hall Nord</strong>
                        </p>

                        {/* Photo placeholder */}
                        <div className="w-full h-44 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center text-gray-600 font-bold shadow-inner border-2 border-gray-300">
                            📷 PHOTO DU LIEU REÇUE
                        </div>

                        <p className="text-sm text-gray-500">
                            Allez sur place et scannez le code NFC pour obtenir votre mot.
                        </p>

                        {/* Zone de simulation NFC */}
                        <div
                            onClick={() => handleScanLieu('OXFORD')}
                            className="w-full min-h-[120px] bg-gradient-to-br from-green-50 to-green-100 rounded-xl border-3 border-dashed border-green-300 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all hover:border-green-500 hover:bg-green-100"
                        >
                            <span className="text-4xl">📍</span>
                            <span className="text-sm text-green-600 font-medium">
                                [ APPUYER UNE FOIS SUR PLACE ]
                            </span>
                        </div>

                        <p className="text-xs text-gray-400">
                            Mode simulation - Votre mot sera : <strong>OXFORD</strong>
                        </p>
                    </div>
                )}

                {/* === ÉCRAN WAIT : Attente équipe === */}
                {currentScreen === 'wait' && (
                    <div className="flex flex-col items-center gap-5 h-full text-center animate-in fade-in duration-300 p-4">
                        <h3 className="text-xl font-bold text-gray-800">✅ Mot trouvé !</h3>

                        {/* Word badge */}
                        <div className="bg-gray-800 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg">
                            {currentWord}
                        </div>

                        <hr className="w-full border-gray-200" />

                        <p className="text-gray-600">En attente des 3 autres équipiers...</p>

                        <div className="text-sm text-gray-500 font-medium bg-gray-100 px-4 py-2 rounded-full">
                            Chargement du puzzle : {groupProgress} / 4
                        </div>

                        {/* Progress dots */}
                        <div className="flex gap-2">
                            {[1, 2, 3, 4].map(i => (
                                <div
                                    key={i}
                                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${i <= groupProgress ? 'bg-green-500' : 'bg-gray-300'
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Chef Panel */}
                        {showChefPanel && (
                            <div className="w-full border-t border-gray-200 pt-4 mt-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <p className="text-sm font-bold text-gray-700 mb-3">👑 Panel Chef de Groupe</p>
                                <Button
                                    onClick={initGyro}
                                    variant="primary"
                                    className="w-full bg-green-600 hover:bg-green-700"
                                >
                                    🎮 LANCER LE DÉFI FINAL
                                </Button>
                            </div>
                        )}
                    </div>
                )}

                {/* === ÉCRAN GYRO : Mini-jeu === */}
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
                            className="w-full h-80 bg-gray-900 relative rounded-xl overflow-hidden border-3 border-gray-600 shadow-xl"
                        >
                            {/* Target */}
                            <div
                                className="w-16 h-16 border-2 border-dashed border-green-500 rounded-full absolute"
                                style={{
                                    left: targetPos.x,
                                    top: targetPos.y,
                                    background: 'rgba(39, 174, 96, 0.1)'
                                }}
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

                {/* === ÉCRAN FINAL : Victoire === */}
                {currentScreen === 'final' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center animate-in fade-in zoom-in duration-300 p-4">
                        <h1 className="text-3xl font-bold text-green-600">🎉 Gagné !</h1>
                        <p className="text-gray-600">Lettre finale débloquée :</p>

                        <div className="text-7xl font-black text-gray-800">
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
