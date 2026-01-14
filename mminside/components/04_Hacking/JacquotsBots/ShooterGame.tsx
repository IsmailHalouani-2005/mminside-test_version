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

export default function ShooterGame() {
    const { goToNextStep } = useGameState();

    // UI State
    const [gameState, setGameState] = useState<'menu' | 'capture' | 'playing' | 'gameover' | 'win'>('menu');
    const [score, setScore] = useState(0);
    const [health, setHealth] = useState(100);
    const [faceImage, setFaceImage] = useState<HTMLImageElement | null>(null);

    // Refs for Game Loop
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const requestRef = useRef<number | undefined>(undefined);
    const enemiesRef = useRef<Enemy[]>([]);
    const bulletsRef = useRef<Bullet[]>([]);
    const crosshairRef = useRef<Point>({ x: 0, y: 0 });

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
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setGameState('capture');
            }
        } catch (err) {
            console.error("Camera Error", err);
            // Skip capture if error
            startGame();
        }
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

    const endGame = (win: boolean) => {
        setGameState(win ? 'win' : 'gameover');
    };

    const shoot = () => {
        if (gameState !== 'playing' || !canvasRef.current) return;
        const { width, height } = canvasRef.current;
        const { x, y } = crosshairRef.current;
        bulletsRef.current.push(new Bullet(width / 2, height / 2, x, y));
    };

    return (
        <DebugWrapper title="04.2 Jacquots Bots (Face Raiders)" nextStep="05_PireDateLestideau">
            <div className="relative w-full h-full min-h-[500px] bg-black overflow-hidden rounded-xl border border-gray-800">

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

                {/* WINNER */}
                {gameState === 'win' && (
                    <div className="absolute inset-0 bg-green-900/90 flex flex-col items-center justify-center z-20 animate-in zoom-in">
                        <h2 className="text-5xl font-black text-white mb-4">SYSTÈME PIRATÉ !</h2>
                        <p className="text-green-200 text-xl mb-8">Accès Root obtenu. Lestideau est vulnérable.</p>
                        <Button onClick={() => goToNextStep('05_PireDateLestideau')} className="bg-white text-green-900 font-bold text-xl py-4 px-8 hover:bg-gray-100">
                            Poursuivre la traque ➡️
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

                        {/* SHOOT BUTTON (Mobile) */}
                        <button
                            className="absolute bottom-8 right-8 w-20 h-20 bg-red-500/50 rounded-full border-4 border-white pointer-events-auto active:scale-90 transition-transform"
                            onTouchStart={(e) => { e.preventDefault(); shoot(); }}
                            onClick={shoot}
                        />
                    </div>
                )}

                {/* GAME CANVAS */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 touch-none"
                    onMouseDown={shoot} // Desktop fallback
                />
            </div>
        </DebugWrapper>
    );
}
