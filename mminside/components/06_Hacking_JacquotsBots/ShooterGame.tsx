"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';
import { Button } from '@/components/shared/Button';

// --- TYPES ---
interface Point {
    x: number;
    y: number;
}

// --- GAME LOGIC HELPERS ---
class Bullet {
    x: number;
    y: number;
    speedX: number;
    speedY: number;
    life: number;

    constructor(x: number, y: number, targetX: number, targetY: number) {
        this.x = x;
        this.y = y;
        const angle = Math.atan2(targetY - y, targetX - x);
        this.speedX = Math.cos(angle) * 15;
        this.speedY = Math.sin(angle) * 15;
        this.life = 60;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
    }

    isAlive(width: number, height: number) {
        return this.life > 0 && this.x > 0 && this.x < width && this.y > 0 && this.y < height;
    }
}

class Enemy {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    rotation: number;
    rotationSpeed: number;
    health: number;
    wobble: number;

    constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 60 + Math.random() * 40;
        this.speedX = (Math.random() - 0.5) * 3;
        this.speedY = (Math.random() - 0.5) * 3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        this.health = 3;
        this.wobble = 0;
    }

    update(width: number, height: number) {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.wobble += 0.1;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        this.x = Math.max(0, Math.min(width, this.x));
        this.y = Math.max(0, Math.min(height, this.y));
    }

    hit() {
        this.health--;
        return this.health <= 0;
    }
}

// --- DIALOGUE OVERLAY COMPONENT ---
interface DialogueOverlayProps {
    messages: string[];
    onComplete: () => void;
}

function DialogueOverlay({ messages, onComplete }: DialogueOverlayProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        setDisplayedText("");
        setIsTyping(true);
        let charIndex = 0;
        const fullText = messages[currentIndex];

        const interval = setInterval(() => {
            if (charIndex < fullText.length) {
                // Capture the character BEFORE updating state to avoid closure issues
                const currentChar = fullText[charIndex];
                charIndex++;
                setDisplayedText(prev => prev + currentChar);
            } else {
                setIsTyping(false);
                clearInterval(interval);
            }
        }, 30); // Speed of typing

        return () => clearInterval(interval);
    }, [currentIndex, messages]);

    const handleNext = () => {
        if (isTyping) {
            // Show all immediately
            setDisplayedText(messages[currentIndex]);
            setIsTyping(false);
        } else {
            if (currentIndex < messages.length - 1) {
                setCurrentIndex(prev => prev + 1);
            } else {
                onComplete();
            }
        }
    };

    return (
        <div className="absolute inset-0 bg-black/90 z-[100] flex flex-col justify-end pb-20 px-6 touch-none" onClick={handleNext}>
            <div className="bg-gray-900 border-2 border-green-500 rounded-lg p-6 max-w-2xl mx-auto w-full relative animate-in slide-in-from-bottom-5 shadow-[0_0_15px_rgba(0,255,0,0.3)]">
                <div className="absolute -top-3 left-4 bg-black px-2 text-green-500 font-bold border border-green-500 text-xs tracking-widest">
                    SYSTEM_LOG
                </div>
                <p className="text-green-400 font-mono text-lg leading-relaxed whitespace-pre-line">
                    {displayedText}
                    <span className="animate-pulse">_</span>
                </p>
                <div className="text-right mt-4 text-xs text-green-700 animate-pulse font-mono flex justify-end items-center gap-2">
                    {isTyping ? "TRANSMISSION..." : <span>TAPER POUR CONTINUER <span className="text-base">▶</span></span>}
                </div>
            </div>
        </div>
    );
}

// --- PROXIMITY GAME COMPONENT ---
interface ProximityGameProps {
    onWin: () => void;
}

function ProximityGame({ onWin }: ProximityGameProps) {
    const [progress, setProgress] = useState(0);
    const [cursorPosition, setCursorPosition] = useState(0);
    const [targetLeft, setTargetLeft] = useState(35);
    const [heat, setHeat] = useState(0);
    const [isNear, setIsNear] = useState(false);
    const [timeLeft, setTimeLeft] = useState(30);
    const [gameActive, setGameActive] = useState(true);
    const [statusText, setStatusText] = useState("RECHERCHE FICHIER...");
    const [statusColor, setStatusColor] = useState("#00ff41");
    const [bgFlash, setBgFlash] = useState(false);

    const gameActiveRef = useRef(gameActive);
    const isNearRef = useRef(isNear);
    const progressRef = useRef(progress);
    const cursorPositionRef = useRef(cursorPosition);
    const targetLeftRef = useRef(targetLeft);
    const heatRef = useRef(heat);
    const timeLeftRef = useRef(timeLeft);

    // Keep refs in sync
    useEffect(() => { gameActiveRef.current = gameActive; }, [gameActive]);
    useEffect(() => { isNearRef.current = isNear; }, [isNear]);
    useEffect(() => { progressRef.current = progress; }, [progress]);
    useEffect(() => { cursorPositionRef.current = cursorPosition; }, [cursorPosition]);
    useEffect(() => { targetLeftRef.current = targetLeft; }, [targetLeft]);
    useEffect(() => { heatRef.current = heat; }, [heat]);
    useEffect(() => { timeLeftRef.current = timeLeft; }, [timeLeft]);

    // Move target zone periodically
    useEffect(() => {
        const interval = setInterval(() => {
            if (gameActiveRef.current) {
                const newTarget = 10 + Math.random() * 60;
                setTargetLeft(newTarget);
            }
        }, 1800);
        return () => clearInterval(interval);
    }, []);

    const resetGame = useCallback(() => {
        setBgFlash(true);
        setTimeout(() => setBgFlash(false), 300);
        setProgress(0);
        setTimeLeft(30);
        setHeat(0);
        setStatusText("INTERFÉRENCE DÉTECTÉE ! RECALIBRAGE...");
    }, []);

    // Main game loop
    useEffect(() => {
        let animationId: number;

        const update = () => {
            if (!gameActiveRef.current) return;

            // Timer
            setTimeLeft(prev => {
                const newTime = prev - 0.016;
                if (newTime <= 0) {
                    resetGame();
                    return 30;
                }
                return newTime;
            });

            // Cursor physics
            setCursorPosition(prev => {
                const targetPos = isNearRef.current ? 60 : 10;
                return prev + (targetPos - prev) * 0.1;
            });

            // Heat management
            setHeat(prev => {
                let newHeat = isNearRef.current ? prev + 0.5 : prev - 1;
                return Math.max(0, Math.min(100, newHeat));
            });

            // Progress and collision
            setProgress(prev => {
                const inZone = cursorPositionRef.current >= targetLeftRef.current &&
                    cursorPositionRef.current <= (targetLeftRef.current + 30);

                if (inZone && isNearRef.current && heatRef.current < 95) {
                    setStatusText("TÉLÉCHARGEMENT...");
                    setStatusColor("#00ff41");
                    const newProgress = Math.min(100, prev + 0.35);

                    if (newProgress >= 100) {
                        setGameActive(false);
                        setStatusText("FICHIER LOCALISÉ !");
                        if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 300]);
                        setTimeout(() => onWin(), 1500);
                        return 100;
                    }
                    return newProgress;
                } else {
                    if (heatRef.current >= 95) {
                        setStatusText("SURCHAUFFE DU SCANNER !");
                        setStatusColor("red");
                    } else {
                        setStatusText("SIGNAL FAIBLE...");
                        setStatusColor("#008f11");
                    }
                    return Math.max(0, prev - 0.05);
                }
            });

            animationId = requestAnimationFrame(update);
        };

        animationId = requestAnimationFrame(update);
        return () => cancelAnimationFrame(animationId);
    }, [onWin, resetGame]);

    const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
        e.preventDefault();
        setIsNear(true);
    };

    const handleTouchEnd = () => {
        setIsNear(false);
    };

    return (
        <div
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden transition-colors duration-200"
            style={{
                backgroundColor: bgFlash ? '#440000' : '#050505',
                fontFamily: "'Courier New', monospace"
            }}
        >
            {/* Proximity Area (Touch Zone) */}
            <div
                className="w-full h-[30%] absolute top-0 flex flex-col items-center justify-center text-center border-b-2 bg-gradient-to-b from-green-900/10 to-transparent"
                style={{
                    borderColor: '#00ff41'
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseDown={handleTouchStart}
                onMouseUp={handleTouchEnd}
                onMouseLeave={handleTouchEnd}
            >
                <div className="text-sm mb-2 font-bold tracking-widest" style={{ color: '#00ff41' }}>
                    SCANNER ACTIF
                </div>
                <div
                    className="text-5xl font-bold mb-2"
                    style={{
                        color: timeLeft < 10 ? '#ff0000' : '#00ff41',
                        textShadow: timeLeft < 10 ? '0 0 15px #ff0000' : '0 0 15px #00ff41'
                    }}
                >
                    {progress >= 100 ? '100%' : timeLeft.toFixed(1)}
                </div>
            </div>

            {/* Status Text */}
            <div
                className="text-base mb-5 h-5 mt-[35%] font-bold tracking-wider"
                style={{ color: statusColor }}
            >
                {statusText}
            </div>

            {/* Gauge Container */}
            <div
                className="w-[85%] h-12 relative border-2 rounded bg-black"
                style={{
                    borderColor: '#1a1a1a'
                }}
            >
                {/* Target Zone */}
                <div
                    className="absolute h-full border-l-2 border-r-2 transition-all duration-[1200ms] ease-in-out bg-green-500/20"
                    style={{
                        width: '30%',
                        left: `${targetLeft}%`,
                        borderColor: '#00ff41'
                    }}
                />

                {/* Progress Bar */}
                <div
                    className="h-full transition-all duration-75"
                    style={{
                        width: `${progress}%`,
                        backgroundColor: '#00ff41',
                        boxShadow: '0 0 15px #00ff41'
                    }}
                />

                {/* Cursor */}
                <div
                    className="absolute w-1 bg-white shadow-[0_0_10px_white]"
                    style={{
                        height: '60px',
                        top: '-6px',
                        left: `${cursorPosition}%`
                    }}
                />
            </div>

            {/* Heat Bar */}
            <div className="w-[85%] mt-6">
                <div className="flex justify-between text-[10px] text-gray-500 mb-1 uppercase">
                    <span>Température Scanner</span>
                    <span>Critique</span>
                </div>
                <div
                    className="w-full h-[6px] bg-gray-900 rounded-full overflow-hidden"
                >
                    <div
                        className="h-full transition-all duration-200"
                        style={{
                            width: `${heat}%`,
                            backgroundColor: heat > 80 ? '#f00' : '#00ff41',
                            boxShadow: heat > 80 ? '0 0 10px #f00' : 'none'
                        }}
                    />
                </div>
            </div>

            <div className="absolute bottom-8 text-center text-xs text-green-500/70 select-none pointer-events-none">
                <p>Maintenez appuyé sur la zone supérieure</p>
                <p>pour scanner le disque.</p>
                <p className="mt-1 text-red-500">Relâchez si surchauffe.</p>
            </div>
        </div>
    );
}

// --- CORE EXPLORER GAME COMPONENT ---
interface CoreExplorerGameProps {
    onWin: () => void;
}

interface Wall {
    x: number;
    y: number;
    w: number;
    h: number;
}

interface Sentinel {
    x: number;
    y: number;
    r: number;
    speed: number;
    dir: number;
    axis: 'x' | 'y';
    range: number;
    start: number;
}

function CoreExplorerGame({ onWin }: CoreExplorerGameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showMenu, setShowMenu] = useState(true);
    const [gameRunning, setGameRunning] = useState(false);

    const WORLD_SIZE = 1800;
    const ballRef = useRef({ x: 100, y: 100, radius: 10, vx: 0, vy: 0 });
    const goal = { x: WORLD_SIZE - 200, y: WORLD_SIZE - 200, size: 80 };

    const walls: Wall[] = [
        { x: 0, y: 0, w: WORLD_SIZE, h: 20 },
        { x: 0, y: 0, w: 20, h: WORLD_SIZE },
        { x: 0, y: WORLD_SIZE - 20, w: WORLD_SIZE, h: 20 },
        { x: WORLD_SIZE - 20, y: 0, w: 20, h: WORLD_SIZE },
        { x: 300, y: 0, w: 30, h: 600 },
        { x: 600, y: 400, w: 30, h: 800 },
        { x: 0, y: 800, w: 400, h: 30 },
        { x: 800, y: 200, w: 600, h: 30 },
        { x: 1000, y: 600, w: 30, h: 800 },
        { x: 300, y: 1400, w: 900, h: 30 }
    ];

    const enemiesRef = useRef<Sentinel[]>([
        { x: 500, y: 300, r: 15, speed: 3, dir: 1, axis: 'y', range: 300, start: 300 },
        { x: 900, y: 1000, r: 15, speed: 5, dir: 1, axis: 'x', range: 400, start: 900 },
        { x: 200, y: 1200, r: 15, speed: 4, dir: 1, axis: 'x', range: 600, start: 200 }
    ]);

    const gameRunningRef = useRef(false);
    const animationRef = useRef<number | undefined>(undefined);

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Gyroscope handler
    useEffect(() => {
        const handleOrientation = (e: DeviceOrientationEvent) => {
            if (!gameRunningRef.current) return;
            ballRef.current.vx = (e.gamma || 0) * 0.3;
            ballRef.current.vy = (e.beta || 0) * 0.3;
        };

        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, []);

    // Mouse fallback for desktop
    useEffect(() => {
        let lastX = 0, lastY = 0;
        const handleMouseMove = (e: MouseEvent) => {
            if (!gameRunningRef.current) return;
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            ballRef.current.vx = dx * 0.3;
            ballRef.current.vy = dy * 0.3;
            lastX = e.clientX;
            lastY = e.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const resetBall = useCallback(() => {
        ballRef.current = { x: 100, y: 100, radius: 10, vx: 0, vy: 0 };
        enemiesRef.current = [
            { x: 500, y: 300, r: 15, speed: 3, dir: 1, axis: 'y', range: 300, start: 300 },
            { x: 900, y: 1000, r: 15, speed: 5, dir: 1, axis: 'x', range: 400, start: 900 },
            { x: 200, y: 1200, r: 15, speed: 4, dir: 1, axis: 'x', range: 600, start: 200 }
        ];
    }, []);

    const gameLoop = useCallback(() => {
        if (!gameRunningRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        const ball = ballRef.current;
        const enemies = enemiesRef.current;

        // Update ball position
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Update enemies
        enemies.forEach(e => {
            e[e.axis] += e.speed * e.dir;
            if (e[e.axis] > e.start + e.range || e[e.axis] < e.start) e.dir *= -1;

            // Check collision with ball
            const dx = ball.x - e.x;
            const dy = ball.y - e.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < ball.radius + e.r) {
                gameRunningRef.current = false;
                setGameRunning(false);
                resetBall();
                setShowMenu(true);
                return;
            }
        });

        // Wall collision
        walls.forEach(w => {
            if (ball.x + ball.radius > w.x && ball.x - ball.radius < w.x + w.w &&
                ball.y + ball.radius > w.y && ball.y - ball.radius < w.y + w.h) {
                ball.x -= ball.vx;
                ball.y -= ball.vy;
                ball.vx *= -0.2;
                ball.vy *= -0.2;
            }
        });

        // Check win condition
        if (ball.x > goal.x && ball.x < goal.x + goal.size &&
            ball.y > goal.y && ball.y < goal.y + goal.size) {
            gameRunningRef.current = false;
            setGameRunning(false);
            if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 300]);
            setTimeout(() => onWin(), 500);
            return;
        }

        // Draw
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, width, height);

        const camX = width / 2 - ball.x;
        const camY = height / 2 - ball.y;

        ctx.save();
        ctx.translate(camX, camY);

        // Draw walls
        walls.forEach(w => {
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00ff41';
            ctx.fillStyle = '#00441b';
            ctx.fillRect(w.x, w.y, w.w, w.h);

            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#00ff41';
            ctx.lineWidth = 2;
            ctx.strokeRect(w.x, w.y, w.w, w.h);
        });

        // Draw goal (SSD)
        ctx.fillStyle = '#4488ff';
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#0088ff';
        ctx.fillRect(goal.x, goal.y, goal.size, goal.size);
        ctx.shadowBlur = 0;

        // Draw text on goal
        ctx.fillStyle = '#000';
        ctx.font = 'bold 16px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText('SSD', goal.x + goal.size / 2, goal.y + goal.size / 2 + 5);

        // Draw sentinels
        ctx.fillStyle = '#ff0000';
        enemies.forEach(e => {
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,0,0,0.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r + 10, 0, Math.PI * 2);
            ctx.stroke();
        });

        // Draw ball
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#fff';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();

        // Draw direction arrow
        const angle = Math.atan2(goal.y - ball.y, goal.x - ball.x);
        ctx.save();
        ctx.translate(width - 50, 50);
        ctx.rotate(angle);
        ctx.strokeStyle = '#00ff41';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-15, -8);
        ctx.lineTo(15, 0);
        ctx.lineTo(-15, 8);
        ctx.stroke();
        ctx.restore();

        // Torch effect (fog of war)
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, 200);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
        gradient.addColorStop(0.8, 'rgba(0, 0, 0, 0.4)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 200, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        animationRef.current = requestAnimationFrame(gameLoop);
    }, [onWin, resetBall, walls, goal]);

    const startGame = async () => {
        // Request gyro permission on iOS
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            try {
                const state = await (DeviceOrientationEvent as any).requestPermission();
                if (state !== 'granted') return;
            } catch (e) {
                console.error(e);
            }
        }

        resetBall();
        setShowMenu(false);
        setGameRunning(true);
        gameRunningRef.current = true;
        animationRef.current = requestAnimationFrame(gameLoop);
    };

    useEffect(() => {
        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <div className="absolute inset-0 bg-black overflow-hidden" style={{ fontFamily: "'Courier New', monospace" }}>
            {/* Menu */}
            {showMenu && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center" style={{ color: '#00ff41' }}>
                    <h1 className="text-3xl font-bold mb-4" style={{ textShadow: '0 0 10px #00ff41' }}>
                        CARTE MÈRE
                    </h1>
                    <p className="mb-6 text-sm opacity-80">
                        Inclinez pour déplacer la sonde.<br />
                        Atteignez le SSD.
                    </p>
                    <button
                        onClick={startGame}
                        className="px-6 py-3 bg-transparent border-2 text-lg cursor-pointer hover:bg-green-900/30 transition-colors"
                        style={{ borderColor: '#00ff41', color: '#00ff41' }}
                    >
                        COMMENCER
                    </button>
                </div>
            )}

            {/* UI */}
            {gameRunning && (
                <div className="absolute top-5 left-5 z-5 font-bold" style={{ color: '#00ff41', textShadow: '0 0 5px #00ff41' }}>
                    EXPLORATION : ÉTAGE 2
                </div>
            )}

            <canvas ref={canvasRef} className="block" />
        </div>
    );
}

// --- MAGNETIC LOCK GAME COMPONENT ---
interface MagneticLockGameProps {
    onWin: () => void;
}

function MagneticLockGame({ onWin }: MagneticLockGameProps) {
    const [showMenu, setShowMenu] = useState(true);
    const [gameActive, setGameActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(30.0);
    const [progress, setProgress] = useState(0);
    const [layersWon, setLayersWon] = useState(0);
    const [statusText, setStatusText] = useState("VÉRIFICATION BIOS...");
    const [statusColor, setStatusColor] = useState("#ff0000");
    const [isPanicMode, setIsPanicMode] = useState(false);
    const [targetAngle, setTargetAngle] = useState(Math.random() * 360);
    const [needleAngle, setNeedleAngle] = useState(0);
    const [hasWon, setHasWon] = useState(false);

    const currentAlphaRef = useRef(0);
    const gameActiveRef = useRef(false);
    const targetAngleRef = useRef(Math.random() * 360);
    const progressRef = useRef(0);
    const timeLeftRef = useRef(30.0);
    const layersWonRef = useRef(0);

    // Sync refs
    useEffect(() => { gameActiveRef.current = gameActive; }, [gameActive]);
    useEffect(() => { targetAngleRef.current = targetAngle; }, [targetAngle]);
    useEffect(() => { progressRef.current = progress; }, [progress]);
    useEffect(() => { timeLeftRef.current = timeLeft; }, [timeLeft]);
    useEffect(() => { layersWonRef.current = layersWon; }, [layersWon]);

    // Gyroscope handler
    useEffect(() => {
        const handleOrientation = (e: DeviceOrientationEvent) => {
            currentAlphaRef.current = e.alpha || 0;
        };
        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, []);

    // Mouse fallback for desktop
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!gameActiveRef.current) return;
            currentAlphaRef.current = (e.clientX / window.innerWidth) * 360;
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Main game loop
    useEffect(() => {
        let animationId: number;

        const update = () => {
            if (!gameActiveRef.current) return;

            // Timer
            setTimeLeft(prev => {
                const newTime = prev - 0.016;
                if (newTime <= 0) {
                    gameActiveRef.current = false;
                    setGameActive(false);
                    setShowMenu(true);
                    setProgress(0);
                    setLayersWon(0);
                    setTimeLeft(30);
                    return 30;
                }
                return newTime;
            });

            // Panic mode
            setIsPanicMode(timeLeftRef.current <= 5.0);

            // Target drifts slowly
            setTargetAngle(prev => prev + 0.3);

            // Needle with noise
            const noise = (Math.random() - 0.5) * 4;
            setNeedleAngle(-currentAlphaRef.current + noise);

            // Calculate difference
            let diff = Math.abs(((-currentAlphaRef.current % 360) + 360) % 360 - (targetAngleRef.current % 360));
            if (diff > 180) diff = 360 - diff;

            // Precision check (8 degrees -> plus facile)
            setProgress(prev => {
                let newProgress: number;
                if (diff < 8) {
                    newProgress = Math.min(100, prev + 0.8);
                    setStatusText("DÉVERROUILLAGE...");
                    setStatusColor("#00ff41");
                    if (navigator.vibrate) navigator.vibrate(15);
                } else {
                    newProgress = Math.max(0, prev - 1.2);
                    setStatusText("LOCKED");
                    setStatusColor("#ff0000");
                }

                // Check layer completion
                if (newProgress >= 100) {
                    const newLayersWon = layersWonRef.current + 1;
                    setLayersWon(newLayersWon);

                    if (newLayersWon >= 3) {
                        // Victory!
                        gameActiveRef.current = false;
                        setGameActive(false);
                        setHasWon(true);
                        setStatusText("ACCÈS AUTORISÉ");
                        setStatusColor("gold");
                        if (navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 300]);
                        setTimeout(() => onWin(), 1500);
                        return 100;
                    } else {
                        // Next layer
                        setTargetAngle(Math.random() * 360);
                        setTimeLeft(prev => prev + 10);
                        setStatusText(`NIVEAU ${newLayersWon}/3...`);
                        return 0;
                    }
                }
                return newProgress;
            });

            animationId = requestAnimationFrame(update);
        };

        if (gameActive) {
            animationId = requestAnimationFrame(update);
        }
        return () => cancelAnimationFrame(animationId);
    }, [gameActive, onWin]);

    const startGame = async () => {
        // Request gyro permission on iOS
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            try {
                const state = await (DeviceOrientationEvent as any).requestPermission();
                if (state !== 'granted') return;
            } catch (e) {
                console.error(e);
            }
        }

        setShowMenu(false);
        setGameActive(true);
        setTimeLeft(30);
        setProgress(0);
        setLayersWon(0);
        setTargetAngle(Math.random() * 360);
        setHasWon(false);
        gameActiveRef.current = true;
    };

    return (
        <div
            className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden transition-all duration-100 ${isPanicMode ? 'animate-pulse' : ''
                }`}
            style={{
                backgroundColor: isPanicMode ? '#100' : '#000',
                fontFamily: "'Courier New', monospace",
                filter: isPanicMode ? 'blur(1px)' : 'none'
            }}
        >
            {/* Menu */}
            {showMenu && (
                <div className="flex flex-col items-center justify-center z-10">
                    <button
                        onClick={startGame}
                        className="px-8 py-4 bg-red-950 border border-red-600 text-red-500 text-lg cursor-pointer hover:bg-red-900/50 transition-colors"
                        style={{ fontFamily: "'Courier New', monospace" }}
                    >
                        INITIALISER FORÇAGE BIOS
                    </button>
                    <p className="mt-4 text-xs text-red-500">Tournez-vous pour aligner l'aiguille.</p>
                </div>
            )}

            {/* Game */}
            {!showMenu && (
                <>
                    {/* Timer */}
                    <div
                        className="font-bold mb-2 transition-all duration-200"
                        style={{
                            fontSize: isPanicMode ? '3.5em' : '2.5em',
                            color: hasWon ? 'gold' : (isPanicMode && Math.floor(timeLeft * 10) % 2 === 0 ? '#fff' : '#f00')
                        }}
                    >
                        {hasWon ? 'OPEN' : timeLeft.toFixed(1)}
                    </div>

                    {/* Lock Visual */}
                    <div
                        className="w-60 h-60 border-2 border-red-600 rounded-full relative flex items-center justify-center"
                        style={{ boxShadow: 'inset 0 0 20px #500' }}
                    >
                        {/* Target Zone */}
                        <div
                            className="absolute w-2 h-full left-1/2 -ml-1"
                            style={{
                                background: '#00ff41',
                                transformOrigin: 'center',
                                transform: `rotate(${targetAngle}deg)`,
                                boxShadow: '0 0 20px #00ff41'
                            }}
                        />

                        {/* Needle */}
                        <div
                            className="absolute w-1 bg-white"
                            style={{
                                height: '110px',
                                bottom: '50%',
                                transformOrigin: 'bottom center',
                                transform: `rotate(${needleAngle}deg)`
                            }}
                        />
                    </div>

                    {/* Status */}
                    <div
                        className="mt-8 text-center h-12 text-sm tracking-wide"
                        style={{ color: statusColor }}
                    >
                        {statusText}
                    </div>

                    {/* Progress Bar */}
                    <div className="w-64 h-2 mt-4" style={{ background: '#200' }}>
                        <div
                            className="h-full transition-all duration-100"
                            style={{
                                width: `${progress}%`,
                                background: '#ff0000',
                                boxShadow: '0 0 10px #f00'
                            }}
                        />
                    </div>

                    {/* Layer indicator */}
                    <div className="mt-4 text-xs" style={{ color: '#555' }}>
                        SECURITÉ {layersWon + 1}/3
                    </div>
                </>
            )}
        </div>
    );
}

export default function ShooterGame() {
    const { nextStep } = useGameState();

    // UI State - All game phases
    // Phases: menu -> capture -> playing (shooter) -> magnetic -> explorer -> proximity
    const [gameState, setGameState] = useState<'menu' | 'capture' | 'playing' | 'gameover' | 'win' | 'proximity' | 'proximityWin' | 'explorer' | 'explorerWin' | 'magnetic' | 'magneticWin'>('menu');
    const [score, setScore] = useState(0);
    const [health, setHealth] = useState(100);
    const [faceImage, setFaceImage] = useState<HTMLImageElement | null>(null);

    // Dialogue State
    const [showDialogue, setShowDialogue] = useState(false);
    const [dialogueScript, setDialogueScript] = useState<string[]>([]);
    const [onDialogueComplete, setOnDialogueComplete] = useState<() => void>(() => { });

    // Refs for Game Loop
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const requestRef = useRef<number | undefined>(undefined);
    const enemiesRef = useRef<Enemy[]>([]);
    const bulletsRef = useRef<Bullet[]>([]);
    const crosshairRef = useRef<Point>({ x: 0, y: 0 });
    const gameEndedRef = useRef(false);

    // --- CANVAS RESIZE ---
    const handleResize = useCallback(() => {
        if (canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
        }
    }, []);

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, [handleResize]);

    // --- GYROSCOPE ---
    useEffect(() => {
        const handleOrientation = (e: DeviceOrientationEvent) => {
            if (gameState !== 'playing' || !canvasRef.current) return;

            const width = canvasRef.current.width;
            const height = canvasRef.current.height;
            const gamma = e.gamma || 0; // Left-Right
            const beta = e.beta || 0;   // Front-Back

            // Map gamma (-45 to 45) to X
            let x = width / 2 + (gamma / 45) * (width / 2);
            x = Math.max(0, Math.min(width, x));

            // Map beta (0 to 90) to Y
            let y = height / 2 + ((beta - 45) / 45) * (height / 2);
            y = Math.max(0, Math.min(height, y));

            crosshairRef.current = { x, y };
        };

        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, [gameState]);

    // --- MOUSE FALLBACK (DEBUG) ---
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (gameState !== 'playing') return;
            crosshairRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [gameState]);


    // --- GAME LOOP ---
    const gameLoop = useCallback(() => {
        // Stop if game has ended
        if (gameEndedRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        // Clear
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Update Bullets
        for (let i = bulletsRef.current.length - 1; i >= 0; i--) {
            const b = bulletsRef.current[i];
            b.update();

            // Draw Bullet
            ctx.fillStyle = '#ffff00';
            ctx.beginPath();
            ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ff0000';
            ctx.lineWidth = 2;
            ctx.stroke();

            if (!b.isAlive(canvas.width, canvas.height)) {
                bulletsRef.current.splice(i, 1);
            }
        }

        // Update Enemies
        for (let i = enemiesRef.current.length - 1; i >= 0; i--) {
            const e = enemiesRef.current[i];
            e.update(canvas.width, canvas.height);

            // Draw Enemy
            ctx.save();
            ctx.translate(e.x, e.y);
            ctx.rotate(e.rotation);
            const wobbleOffset = Math.sin(e.wobble) * 5;

            if (faceImage) {
                ctx.drawImage(faceImage, -e.size / 2 + wobbleOffset, -e.size / 2, e.size, e.size);
            } else {
                ctx.fillStyle = '#ff0066';
                ctx.beginPath();
                ctx.arc(wobbleOffset, 0, e.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Eyes (Just for fun if no face, or on top of face)
            ctx.fillStyle = '#000';
            ctx.beginPath();
            ctx.arc(-e.size / 6 + wobbleOffset, -e.size / 6, 5, 0, Math.PI * 2);
            ctx.arc(e.size / 6 + wobbleOffset, -e.size / 6, 5, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            // Collision Bullet-Enemy
            for (let j = bulletsRef.current.length - 1; j >= 0; j--) {
                const b = bulletsRef.current[j];
                const dx = b.x - e.x;
                const dy = b.y - e.y;
                if (Math.sqrt(dx * dx + dy * dy) < e.size / 2) {
                    bulletsRef.current.splice(j, 1);
                    if (e.hit()) {
                        enemiesRef.current.splice(i, 1);
                        setScore(s => {
                            const newScore = s + 100;
                            if (newScore >= 1000) endGame(true);
                            return newScore;
                        });
                        // Respawn logic
                        if (enemiesRef.current.length < 8) {
                            enemiesRef.current.push(new Enemy(canvas.width, canvas.height));
                        }
                    }
                    break;
                }
            }
        }

        // Damage Player
        if (Math.random() < 0.01 && enemiesRef.current.length > 0) {
            setHealth(h => {
                const newHealth = h - 2; // less damage
                if (newHealth <= 0) endGame(false);
                return newHealth;
            });
        }

        // Draw Crosshair
        const { x, y } = crosshairRef.current;
        ctx.strokeStyle = 'rgba(255, 0, 0, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 0, 0, 0.8)';
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (gameState === 'playing') {
            requestRef.current = requestAnimationFrame(gameLoop);
        }
    }, [gameState, faceImage]);

    useEffect(() => {
        if (gameState === 'playing') {
            requestRef.current = requestAnimationFrame(gameLoop);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [gameState, gameLoop]);

    // --- ACTIONS ---
    const startCamera = async () => {
        // Trigger Intro Dialogue first
        setDialogueScript([
            "INTRUSION DÉTECTÉE : PC DE LESTIDEAU.",
            "PARE-FEU ACTIF : TYPE 'DRONE'.",
            "NEUTRALISEZ 10 DRONES POUR OBTENIR UN ACCÈS."
        ]);
        setOnDialogueComplete(() => async () => {
            setShowDialogue(false);
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setGameState('capture');
                }
            } catch (err) {
                console.error("Camera Error", err);
                startGame();
            }
        });
        setShowDialogue(true);
    };

    const captureFrame = () => {
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);

            const img = new Image();
            img.src = canvas.toDataURL();
            setFaceImage(img);

            // Stop Stream
            const stream = videoRef.current.srcObject as MediaStream;
            stream?.getTracks().forEach(t => t.stop());

            startGame();
        }
    };

    const startGame = () => {
        gameEndedRef.current = false;
        setScore(0);
        setHealth(100);
        enemiesRef.current = [];
        bulletsRef.current = [];

        // Init Enemies
        if (canvasRef.current) {
            for (let i = 0; i < 5; i++) enemiesRef.current.push(new Enemy(canvasRef.current.width, canvasRef.current.height));
        }

        setGameState('playing');

        // Request Gyro Permission (iOS)
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            (DeviceOrientationEvent as any).requestPermission()
                .catch(console.error);
        }
    };

    const endGame = useCallback((win: boolean) => {
        gameEndedRef.current = true;
        if (requestRef.current) {
            cancelAnimationFrame(requestRef.current);
            requestRef.current = undefined;
        }
        setGameState(win ? 'win' : 'gameover');
    }, []);

    const shoot = () => {
        if (gameState !== 'playing' || !canvasRef.current) return;
        const { width, height } = canvasRef.current;
        const { x, y } = crosshairRef.current;
        bulletsRef.current.push(new Bullet(width / 2, height / 2, x, y));
    };

    // --- GAME FLOW HANDLERS WITH DIALOGUES ---

    // 1. End of Shooter (Win) -> Handled in render 'win' state button

    // 2. Start Magnetic (replaces Proximity transition)
    const startMagnetic = () => {
        setDialogueScript([
            "PARE-FEU NEUTRALISÉ. ACCÈS SYSTÈME OBTENU.",
            "ATTENTION : BIOS VERROUILLÉ PAR SÉCURITÉ MAGNÉTIQUE.",
            "UTILISEZ LE GYROSCOPE POUR FORCER LE VERROU."
        ]);
        setOnDialogueComplete(() => () => {
            setShowDialogue(false);
            setGameState('magnetic');
        });
        setShowDialogue(true);
    };

    // 3. End Magnetic (Win) -> Start Explorer
    const handleMagneticWin = () => {
        setGameState('magneticWin');
    };

    const startExplorer = () => {
        setDialogueScript([
            "ACCÈS BIOS : AUTORISÉ.",
            "VOUS ÊTES MAINTENANT DANS LA CARTE MÈRE.",
            "FRAYEZ-VOUS UN CHEMIN JUSQU'AU DISQUE SSD.",
            "ÉVITEZ LES IMPULSIONS ÉLECTRIQUES."
        ]);
        setOnDialogueComplete(() => () => {
            setShowDialogue(false);
            setGameState('explorer');
        });
        setShowDialogue(true);
    };

    // 4. End Explorer (Win) -> Start Proximity
    const handleExplorerWin = () => {
        setGameState('explorerWin');
    };

    const startProximity = () => {
        setDialogueScript([
            "DISQUE SSD ATTEINT.",
            "RECHERCHE DU FICHIER 'LECAIS.TXT' EN COURS...",
            "UTILISEZ LE SCANNER DE PROXIMITÉ POUR LE LOCALISER.",
            "NAVIGUEZ À L'AVEUGLE."
        ]);
        setOnDialogueComplete(() => () => {
            setShowDialogue(false);
            setGameState('proximity');
        });
        setShowDialogue(true);
    };


    // 5. End Proximity (Win) -> Transition to Next Step
    const handleProximityWin = () => {
        setGameState('proximityWin');
    };

    const finishMission = () => {
        setDialogueScript([
            "FICHIER RÉCUPÉRÉ AVEC SUCCÈS.",
            "CONTENU DÉCHIFFRÉ : DATE DU PIRE RENDEZ-VOUS.",
            "DÉCONNEXION DU SYSTÈME..."
        ]);
        setOnDialogueComplete(() => () => {
            setShowDialogue(false);
            nextStep();
        });
        setShowDialogue(true);
    };


    return (
        <DebugWrapper title="04.2 Jacquots Bots (Face Raiders)" nextStep="05_PireDateLestideau">
            <div className="relative w-full h-full min-h-[500px] bg-black overflow-hidden rounded-xl border border-gray-800">

                {/* DIALOGUE OVERLAY */}
                {showDialogue && (
                    <DialogueOverlay messages={dialogueScript} onComplete={onDialogueComplete} />
                )}

                {/* MENU */}
                {gameState === 'menu' && (
                    <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center p-6 text-center z-20">
                        <h1 className="text-4xl font-bold text-white mb-4">👾 Face Raiders 👾</h1>
                        <p className="text-gray-300 mb-8 max-w-sm">
                            Infiltrez le réseau de Lestideau en éliminant les drones de sécurité.<br />
                            <span className="text-newRed font-bold">Objectif : 1000 Points</span>
                        </p>
                        <Button onClick={startCamera} className="bg-gradient-to-r from-blue-600 to-purple-600 border-none text-xl py-4 px-8">
                            ▶️ Commencer la mission
                        </Button>
                        <button
                            onClick={() => setGameState('win')}
                            className="mt-4 text-xs text-gray-500 hover:text-gray-300 underline"
                        >
                            ⏭️ Skip → Jeu 2
                        </button>
                    </div>
                )}

                {/* CAPTURE */}
                <div className={`absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 ${gameState !== 'capture' ? 'hidden' : ''}`}>
                    <video ref={videoRef} autoPlay playsInline muted className="w-[300px] h-[300px] object-cover rounded-full border-4 border-blue-500 mb-6" />
                    <Button onClick={captureFrame} className="bg-blue-500 hover:bg-blue-600">
                        📸 Capturer mon visage (Agent)
                    </Button>
                </div>

                {/* GAME OVER */}
                {gameState === 'gameover' && (
                    <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
                        <h2 className="text-5xl font-black text-red-600 mb-4">ÉCHEC MISSION</h2>
                        <p className="text-white text-xl mb-6">Score Final: {score}</p>
                        <Button onClick={startGame} variant="outline" className="border-red-600 text-red-500 hover:bg-red-900/20">
                            🔄 Réessayer
                        </Button>
                    </div>
                )}

                {/* WINNER (SHOOTER) -> GO TO MAGNETIC */}
                {gameState === 'win' && (
                    <div className="absolute inset-0 bg-green-900/90 flex flex-col items-center justify-center z-20 animate-in zoom-in">
                        <h2 className="text-5xl font-black text-white mb-4">PHASE 1 COMPLÈTE !</h2>
                        <p className="text-green-200 text-xl mb-8">Accès initial obtenu.</p>
                        <Button onClick={startMagnetic} className="bg-white text-green-900 font-bold text-xl py-4 px-8 hover:bg-gray-100">
                            🔒 Déverrouiller le BIOS ➡️
                        </Button>
                    </div>
                )}

                {/* MAGNETIC LOCK GAME */}
                {gameState === 'magnetic' && (
                    <div className="absolute inset-0 z-30">
                        <MagneticLockGame onWin={handleMagneticWin} />
                        <button
                            onClick={handleMagneticWin}
                            className="absolute bottom-4 right-4 z-50 px-3 py-1 bg-gray-800/80 text-gray-400 text-xs rounded hover:bg-gray-700 hover:text-white"
                        >
                            ⏭️ Skip
                        </button>
                    </div>
                )}

                {/* MAGNETIC WIN -> GO TO EXPLORER */}
                {gameState === 'magneticWin' && (
                    <div className="absolute inset-0 bg-green-900/90 flex flex-col items-center justify-center z-20 animate-in zoom-in">
                        <h2 className="text-5xl font-black text-white mb-4">PHASE 2 COMPLÈTE !</h2>
                        <p className="text-green-200 text-xl mb-8">BIOS déverrouillé.</p>
                        <Button onClick={startExplorer} className="bg-white text-green-900 font-bold text-xl py-4 px-8 hover:bg-gray-100">
                            🎯 Explorer la carte mère ➡️
                        </Button>
                    </div>
                )}

                {/* EXPLORER GAME */}
                {gameState === 'explorer' && (
                    <div className="absolute inset-0 z-30">
                        <CoreExplorerGame onWin={handleExplorerWin} />
                        <button
                            onClick={handleExplorerWin}
                            className="absolute bottom-4 right-4 z-50 px-3 py-1 bg-gray-800/80 text-gray-400 text-xs rounded hover:bg-gray-700 hover:text-white"
                        >
                            ⏭️ Skip
                        </button>
                    </div>
                )}

                {/* EXPLORER WIN -> GO TO PROXIMITY */}
                {gameState === 'explorerWin' && (
                    <div className="absolute inset-0 bg-green-900/90 flex flex-col items-center justify-center z-20 animate-in zoom-in">
                        <h2 className="text-5xl font-black text-white mb-4">PHASE 3 COMPLÈTE !</h2>
                        <p className="text-green-200 text-xl mb-8">Disque SSD atteint.</p>
                        <Button onClick={startProximity} className="bg-white text-green-900 font-bold text-xl py-4 px-8 hover:bg-gray-100">
                            ⚡ Scanner les fichiers ➡️
                        </Button>
                    </div>
                )}

                {/* PROXIMITY GAME */}
                {gameState === 'proximity' && (
                    <div className="absolute inset-0 z-30">
                        <ProximityGame onWin={handleProximityWin} />
                        <button
                            onClick={handleProximityWin}
                            className="absolute bottom-4 right-4 z-50 px-3 py-1 bg-gray-800/80 text-gray-400 text-xs rounded hover:bg-gray-700 hover:text-white"
                        >
                            ⏭️ Skip
                        </button>
                    </div>
                )}

                {/* PROXIMITY WIN (FINAL) -> FINISH */}
                {gameState === 'proximityWin' && (
                    <div className="absolute inset-0 bg-green-900/90 flex flex-col items-center justify-center z-20 animate-in zoom-in">
                        <h2 className="text-5xl font-black text-white mb-4">🎉 SYSTÈME COMPROMIS ! 🎉</h2>
                        <p className="text-green-200 text-xl mb-8">Fichier 'Pire Date' récupéré.</p>
                        <Button onClick={finishMission} className="bg-white text-green-900 font-bold text-xl py-4 px-8 hover:bg-gray-100">
                            📂 Lire les données ➡️

                        </Button>
                    </div>
                )}

                {/* HUD */}
                {gameState === 'playing' && (
                    <div className="absolute inset-0 pointer-events-none z-10">
                        <div className="absolute top-4 left-4 text-white font-bold text-xl shadow-black drop-shadow-md">
                            Score: {score}
                        </div>
                        <div className="absolute top-4 right-4 text-xl font-bold drop-shadow-md text-red-500">
                            ❤️ {health}
                        </div>
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
                            Visez avec votre appareil • Tirez pour détruire
                        </div>

                        {/* SKIP BUTTON */}
                        <button
                            onClick={() => { gameEndedRef.current = true; setGameState('win'); }}
                            className="absolute bottom-4 left-4 px-3 py-1 bg-gray-800/80 text-gray-400 text-xs rounded hover:bg-gray-700 hover:text-white pointer-events-auto"
                        >
                            ⏭️ Skip
                        </button>

                        {/* SHOOT BUTTON (Mobile) */}
                        <button
                            className="absolute bottom-8 right-8 w-20 h-20 bg-red-500/50 rounded-full border-4 border-white pointer-events-auto active:scale-90 transition-transform"
                            onTouchStart={(e) => { e.preventDefault(); shoot(); }}
                            onClick={shoot}
                        />
                    </div>
                )}

                {/* GAME CANVAS - Only visible during playing state */}
                <canvas
                    ref={canvasRef}
                    className={`absolute inset-0 touch-none ${gameState !== 'playing' ? 'hidden' : ''}`}
                    onMouseDown={shoot} // Desktop fallback
                />
            </div>
        </DebugWrapper>
    );
}
