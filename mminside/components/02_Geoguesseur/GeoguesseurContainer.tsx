"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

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
    const { simulatedPlayerId, goToNextStep, stepProgress, validatePlayerStep } = useGameState();

    // Screen management
    const [currentScreen, setCurrentScreen] = useState<GameScreen>('start');

    // Geo game state
    const [code, setCode] = useState("");
    const [error, setError] = useState(false);
    const [showResult, setShowResult] = useState(false);

    // Gyro game state
    const [ballPos, setBallPos] = useState({ x: 150, y: 150 });
    const [targetPos, setTargetPos] = useState({ x: 100, y: 100 });
    const [obstacles, setObstacles] = useState<ObstacleData[]>([]);
    const [currentWord, setCurrentWord] = useState('---');
    const [currentLetterIdx, setCurrentLetterIdx] = useState(0);
    const [gameActive, setGameActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);
    const [holdTime, setHoldTime] = useState(0);
    const [flashRed, setFlashRed] = useState(false);

    // Camera state
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    // Group state
    const [groupProgress, setGroupProgress] = useState(0);
    const [showChefPanel, setShowChefPanel] = useState(false);

    // Refs
    const arenaRef = useRef<HTMLDivElement>(null);
    const ballRef = useRef<HTMLDivElement>(null);

    // Validation status for current player
    const isCurrentPlayerValidated = stepProgress[simulatedPlayerId];

    // Count how many players have validated
    const validatedCount = Object.keys(stepProgress).length;
    const canMoveToNextStep = validatedCount >= 1;

    const PLAYER_DATA: Record<string, { img: string, validCode: string, locationName: string, funnyReason: string }> = {
        'p1': {
            img: 'https://placehold.co/600x400/FFCCCC/black?text=Loc+Secretariat\n(Code:+A1)',
            validCode: 'A1',
            locationName: 'Devant le bureau A102',
            funnyReason: "Vous avez été surpris en train de miner du Bitcoin sur les PC de la salle 204 pendant les cours de Design."
        },
        'p2': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Cafeteria\n(Code:+B2)',
            validCode: 'B2',
            locationName: 'Machine à café',
            funnyReason: "Vous avez mangé le sandwich triangle du Directeur dans le frigo des profs. C'était un poulet-curry."
        },
        'p3': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Amphi\n(Code:+C3)',
            validCode: 'C3',
            locationName: 'Estrade Amphi A',
            funnyReason: "Vous avez remplacé l'économiseur d'écran de l'amphi par une boucle de 10h de 'Nyan Cat'."
        },
        'p4': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Biblio\n(Code:+D4)',
            validCode: 'D4',
            locationName: 'Rayon Informatique',
            funnyReason: "Vous avez rendu un devoir de PHP codé entièrement en Comic Sans MS. C'est impardonnable."
        },
    };

    const currentData = PLAYER_DATA[simulatedPlayerId] || PLAYER_DATA['p1'];

    // Camera functions
    const startCamera = async () => {
        setCameraError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsCameraActive(true);
        } catch (err: any) {
            setCameraError(err.message || "Impossible d'accéder à la caméra");
            setIsCameraActive(false);
        }
    };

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

    // Handle NFC scan simulation
    const handleScanSecretariat = (scanResult: string) => {
        if (scanResult === 'SECRÉTARIAT_OK') {
            setCurrentScreen('geo');
        }
    };

    // Validate code
    const handleValidateCode = () => {
        if (code.trim().toUpperCase() === currentData.validCode) {
            validatePlayerStep(simulatedPlayerId);
            setCode("");
            setShowResult(true);
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    // Setup level for gyro game
    const setupLevel = useCallback(() => {
        const arena = arenaRef.current;
        if (!arena) return;

        const w = arena.clientWidth;
        const h = arena.clientHeight;

        // Random target position
        setTargetPos({
            x: Math.random() * (w - 64),
            y: Math.random() * (h - 64)
        });

        // Generate obstacles
        const newObstacles: ObstacleData[] = [];
        const numObs = Math.min(currentLetterIdx + 2, 5);
        for (let i = 0; i < numObs; i++) {
            newObstacles.push({
                id: `obs-${i}`,
                x: Math.random() * (w - 80),
                dir: Math.random() > 0.5 ? 1 : -1,
                top: 50 + Math.random() * (h - 100),
                speed: 1 + Math.random() * 2
            });
        }
        setObstacles(newObstacles);
        setBallPos({ x: w / 2 - 12, y: h / 2 - 12 });
        setHoldTime(0);
    }, [currentLetterIdx]);

    // Init gyro game
    const initGyro = () => {
        setCurrentScreen('gyro');
        setCurrentWord('DIPLOME');
        setCurrentLetterIdx(0);
        setTimeLeft(60);
        setHoldTime(0);
        setGameActive(true);
        setTimeout(() => setupLevel(), 100);
    };

    // Timer effect
    useEffect(() => {
        if (currentScreen !== 'gyro' || !gameActive) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameActive(false);
                    setCurrentScreen('start'); // Game over, restart
                    return 60;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [currentScreen, gameActive]);

    // Ball movement and collision detection
    const gameLoop = useCallback(() => {
        if (!gameActive || currentScreen !== 'gyro') return;

        // Check if ball is in target
        const dx = ballPos.x - targetPos.x - 24;
        const dy = ballPos.y - targetPos.y - 24;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 32) {
            setHoldTime(prev => {
                if (prev >= 80) {
                    // Letter captured!
                    const nextIdx = currentLetterIdx + 1;
                    if (nextIdx >= currentWord.length) {
                        // Victory!
                        setGameActive(false);
                        setCurrentScreen('final');
                    } else {
                        setCurrentLetterIdx(nextIdx);
                        setupLevel();
                    }
                    return 0;
                }
                return prev + 1;
            });
        } else {
            setHoldTime(prev => Math.max(0, prev - 2));
        }

        // Check collision with obstacles
        obstacles.forEach(obs => {
            const obsRect = { x: obs.x, y: obs.top, w: 80, h: 15 };
            const ballRect = { x: ballPos.x, y: ballPos.y, w: 24, h: 24 };

            if (
                ballRect.x < obsRect.x + obsRect.w &&
                ballRect.x + ballRect.w > obsRect.x &&
                ballRect.y < obsRect.y + obsRect.h &&
                ballRect.y + ballRect.h > obsRect.y
            ) {
                // Collision!
                setFlashRed(true);
                setTimeout(() => setFlashRed(false), 200);
                setHoldTime(prev => Math.max(0, prev - 10));
            }
        });

        // Move obstacles
        setObstacles(prev => prev.map(obs => {
            let newX = obs.x + obs.dir * obs.speed;
            const arena = arenaRef.current;
            if (arena) {
                if (newX <= 0 || newX >= arena.clientWidth - 80) {
                    obs.dir *= -1;
                    newX = obs.x + obs.dir * obs.speed;
                }
            }
            return { ...obs, x: newX };
        }));
    }, [ballPos, obstacles, targetPos, currentLetterIdx, currentWord, gameActive, currentScreen, setupLevel]);

    // Game loop interval
    useEffect(() => {
        if (!gameActive || currentScreen !== 'gyro') return;
        const interval = setInterval(gameLoop, 50);
        return () => clearInterval(interval);
    }, [gameLoop, gameActive, currentScreen]);

    // Mouse/gyro movement for ball
    useEffect(() => {
        if (currentScreen !== 'gyro' || !gameActive) return;

        const handleMove = (clientX: number, clientY: number) => {
            const arena = arenaRef.current;
            if (!arena) return;

            const rect = arena.getBoundingClientRect();
            const x = Math.max(0, Math.min(clientX - rect.left - 12, arena.clientWidth - 24));
            const y = Math.max(0, Math.min(clientY - rect.top - 12, arena.clientHeight - 24));
            setBallPos({ x, y });
        };

        const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
        const onTouchMove = (e: TouchEvent) => {
            if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('touchmove', onTouchMove);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('touchmove', onTouchMove);
        };
    }, [currentScreen, gameActive]);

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

    // Cleanup camera on unmount
    useEffect(() => {
        return () => stopCamera();
    }, []);

    return (
        <DebugWrapper title="02. GeoGuesseur IUT" nextStep="03_TestsDeNolan_MMIExplorer">
            <div className={`flex flex-col items-center w-full max-w-sm min-h-[500px] gap-4 transition-colors duration-200 ${flashRed ? 'bg-red-100' : ''}`}>

                {/* === ÉCRAN START : Secrétariat === */}
                {currentScreen === 'start' && (
                    <div className="flex flex-col items-center justify-center gap-5 h-full text-center animate-in fade-in duration-300 p-4">
                        <div className="text-5xl">🏫</div>
                        <h2 className="text-2xl font-bold text-gray-800">Secrétariat IUT</h2>
                        <p className="text-gray-600 text-sm">
                            Scannez le code NFC au secrétariat pour obtenir la localisation.
                        </p>

                        {/* Zone de test caméra */}
                        <div className="w-full bg-gray-900 rounded-xl overflow-hidden border-2 border-gray-600 relative h-48">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className={`w-full h-full object-cover ${isCameraActive ? 'block' : 'hidden'}`}
                            />

                            {isCameraActive && (
                                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                                    ● LIVE
                                </div>
                            )}

                            {!isCameraActive && (
                                <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                                    <span className="text-4xl">📷</span>
                                    <span className="text-gray-400 text-sm">Caméra inactive</span>
                                </div>
                            )}
                        </div>

                        {cameraError && (
                            <p className="text-red-500 text-xs bg-red-50 px-3 py-2 rounded-lg">
                                ⚠️ {cameraError}
                            </p>
                        )}

                        <div className="flex gap-2 w-full">
                            {!isCameraActive ? (
                                <Button
                                    onClick={startCamera}
                                    variant="primary"
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm"
                                >
                                    📷 Tester la Caméra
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

                {/* === ÉCRAN GEO : Récupérer les codes === */}
                {currentScreen === 'geo' && (
                    <div className="flex flex-col items-center gap-6 w-full px-4 animate-in fade-in duration-300">
                        <div className="bg-white p-4 rounded-lg shadow-sm w-full">
                            <p className="text-sm text-gray-700">
                                <span className="font-bold">Secrétaire :</span> "J'ai besoin de codes spécifiques pour débloquer votre dossier. Allez à la localisation indiquée et entrez le code."
                            </p>
                        </div>

                        <div className="w-full aspect-video bg-gray-100 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden shadow-sm relative">
                            {isCurrentPlayerValidated ? (
                                <div className="absolute inset-0 bg-green-500/10 flex flex-col items-center justify-center backdrop-blur-sm z-10 p-4 text-center">
                                    <div className="bg-white rounded-full p-3 shadow-lg mb-2">
                                        <span className="text-2xl">✅</span>
                                    </div>
                                    <p className="font-bold text-green-800">Code récupéré !</p>
                                    <p className="text-xs text-green-700">En attente de vos coéquipiers...</p>
                                </div>
                            ) : (
                                <img
                                    src={currentData.img}
                                    alt={`Localisation pour ${simulatedPlayerId}`}
                                    className="w-full h-full object-cover"
                                />
                            )}
                            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm">
                                Vue: {simulatedPlayerId}
                            </div>
                        </div>

                        {!isCurrentPlayerValidated && (
                            <div className="w-full flex flex-col gap-2">
                                <label className="text-sm font-semibold text-gray-700">Entrez le code</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="Ex: A1"
                                        className={`flex-1 p-3 rounded-lg border focus:outline-none focus:ring-2 transition-colors ${error
                                            ? 'border-red-500 focus:ring-red-500 bg-red-50 text-red-900'
                                            : 'border-gray-300 focus:ring-newGreen/50'
                                            }`}
                                    />
                                    <Button onClick={handleValidateCode} variant="primary">
                                        Valider
                                    </Button>
                                </div>
                                {error && (
                                    <p className="text-xs text-red-500 font-medium">Code incorrect.</p>
                                )}
                            </div>
                        )}

                        {/* Progress dots */}
                        <div className="flex gap-2">
                            {[1, 2, 3, 4].map(i => (
                                <div
                                    key={i}
                                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${i <= groupProgress ? 'bg-green-500' : 'bg-gray-300'}`}
                                />
                            ))}
                        </div>

                        {/* Chef Panel */}
                        {canMoveToNextStep && (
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

                        <button
                            onClick={() => goToNextStep('03_TestsDeNolan_MMIExplorer')}
                            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors"
                        >
                            Aller voir Nolan →
                        </button>
                    </div>
                )}

                {/* === ÉCRAN GYRO : Mini-jeu === */}
                {currentScreen === 'gyro' && (
                    <div className="flex flex-col items-center gap-3 h-full w-full animate-in fade-in duration-300 p-2">
                        <div className="w-full flex justify-between items-center px-2">
                            <span className="text-red-500 font-bold text-lg">{timeLeft}s</span>
                            <span className="text-gray-600 font-medium">
                                Lettre: <span className="font-bold text-blue-600">{currentWord[currentLetterIdx] || '-'}</span>
                            </span>
                        </div>

                        <div
                            ref={arenaRef}
                            className="w-full h-80 bg-gray-900 relative rounded-xl overflow-hidden border-3 border-gray-600 shadow-xl"
                        >
                            <div
                                className="w-16 h-16 border-2 border-dashed border-green-500 rounded-full absolute"
                                style={{
                                    left: targetPos.x,
                                    top: targetPos.y,
                                    background: 'rgba(39, 174, 96, 0.1)'
                                }}
                            />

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

                        <button
                            onClick={() => goToNextStep('03_TestsDeNolan_MMIExplorer')}
                            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors"
                        >
                            Aller voir Nolan →
                        </button>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
