'use client';

import React, { useEffect, useRef, useState } from 'react';

// --- Classes Logiques (Inchangées, mais utilisent les dimensions dynamiques) ---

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
    canvasWidth: number;
    canvasHeight: number;

    constructor(w: number, h: number) {
        this.canvasWidth = w;
        this.canvasHeight = h;
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = 60 + Math.random() * 40;
        this.speedX = (Math.random() - 0.5) * 3;
        this.speedY = (Math.random() - 0.5) * 3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        this.health = 3;
        this.wobble = 0;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.wobble += 0.1;

        // Rebond sur les murs (dynamiques)
        if (this.x < 0 || this.x > this.canvasWidth) this.speedX *= -1;
        if (this.y < 0 || this.y > this.canvasHeight) this.speedY *= -1;

        this.x = Math.max(0, Math.min(this.canvasWidth, this.x));
        this.y = Math.max(0, Math.min(this.canvasHeight, this.y));
    }

    draw(ctx: CanvasRenderingContext2D, faceImage: HTMLImageElement | null) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        const wobbleOffset = Math.sin(this.wobble) * 5;

        if (faceImage) {
            ctx.drawImage(faceImage, -this.size / 2 + wobbleOffset, -this.size / 2, this.size, this.size);
        } else {
            ctx.fillStyle = '#ec4899';
            ctx.beginPath();
            ctx.arc(wobbleOffset, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Yeux
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-this.size / 6 + wobbleOffset, -this.size / 6, 5, 0, Math.PI * 2);
        ctx.arc(this.size / 6 + wobbleOffset, -this.size / 6, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    hit() {
        this.health--;
        return this.health <= 0;
    }
}

class Bullet {
    x: number;
    y: number;
    speedX: number;
    speedY: number;
    life: number;
    canvasWidth: number;
    canvasHeight: number;

    constructor(x: number, y: number, targetX: number, targetY: number, w: number, h: number) {
        this.x = x;
        this.y = y;
        this.canvasWidth = w;
        this.canvasHeight = h;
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

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    isAlive() {
        return this.life > 0 && this.x > 0 && this.x < this.canvasWidth && this.y > 0 && this.y < this.canvasHeight;
    }
}

// --- Composant Principal ---

export default function ShooterGame() {
    const [gameState, setGameState] = useState<'menu' | 'capture' | 'playing' | 'gameover'>('menu');
    const [finalScore, setFinalScore] = useState(0);

    // Refs
    const containerRef = useRef<HTMLDivElement>(null); // NOUVEAU : Ref pour le conteneur parent
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const scoreElRef = useRef<HTMLDivElement>(null);
    const healthElRef = useRef<HTMLDivElement>(null);
    const aimArrowRef = useRef<HTMLDivElement>(null);

    // Game Data
    const gameData = useRef({
        score: 0,
        health: 100,
        enemies: [] as Enemy[],
        bullets: [] as Bullet[],
        faceImage: null as HTMLImageElement | null,
        crosshairX: 0,
        crosshairY: 0,
        width: 0, // Taille dynamique du conteneur
        height: 0,
        isRunning: false
    });

    const animationFrameId = useRef<number>(0);

    // --- Gestion du redimensionnement via ResizeObserver ---
    // Dans FaceRaidersGame.tsx, remplace le useEffect du ResizeObserver par celui-ci :
    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current && canvasRef.current) {
                const { clientWidth, clientHeight } = containerRef.current;

                // Si la taille est 0 (bug fréquent), on force une taille min
                const width = clientWidth || window.innerWidth;
                const height = clientHeight || window.innerHeight;

                canvasRef.current.width = width;
                canvasRef.current.height = height;
                gameData.current.width = width;
                gameData.current.height = height;
            }
        };

        // Petit délai pour laisser le temps au DOM de s'afficher
        const timeoutId = setTimeout(updateSize, 100);

        // Observer
        const resizeObserver = new ResizeObserver(() => updateSize());
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        window.addEventListener('resize', updateSize);

        return () => {
            clearTimeout(timeoutId);
            resizeObserver.disconnect();
            window.removeEventListener('resize', updateSize);
        };
    }, []);

    // Gestion Gyroscope (Reste similaire, mais utilise les dimensions dynamiques)
    useEffect(() => {
        const handleOrientation = (e: DeviceOrientationEvent) => {
            if (gameData.current.isRunning) {
                const { width, height } = gameData.current;
                const gamma = e.gamma || 0;
                const beta = e.beta || 0;

                // Calcul dynamique basé sur la taille actuelle du conteneur
                let cx = width / 2 + (gamma / 45) * (width / 2);
                let cy = height / 2 + ((beta - 45) / 45) * (height / 2);

                gameData.current.crosshairX = Math.max(0, Math.min(width, cx));
                gameData.current.crosshairY = Math.max(0, Math.min(height, cy));

                if (aimArrowRef.current) {
                    const centerX = width / 2;
                    const centerY = height / 2;
                    const angle = Math.atan2(gameData.current.crosshairY - centerY, gameData.current.crosshairX - centerX);
                    const angleDeg = angle * (180 / Math.PI) + 90;
                    aimArrowRef.current.style.transform = `translate(-50%, -100%) rotate(${angleDeg}deg)`;
                    aimArrowRef.current.style.top = `${centerY}px`;
                    aimArrowRef.current.style.left = `${centerX}px`;
                }
            }
        };

        if (window.DeviceOrientationEvent) {
            window.addEventListener('deviceorientation', handleOrientation);
        }
        return () => {
            if (window.DeviceOrientationEvent) {
                window.removeEventListener('deviceorientation', handleOrientation);
            }
        };
    }, []);

    // Boucle de Jeu
    const loop = () => {
        if (!canvasRef.current || !gameData.current.isRunning) return;
        const ctx = canvasRef.current.getContext('2d');
        if (!ctx) return;

        const gd = gameData.current;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, gd.width, gd.height);

        // Enemies (Passer width/height actuels au cas où la fenêtre change)
        for (let i = gd.enemies.length - 1; i >= 0; i--) {
            const enemy = gd.enemies[i];
            // On met à jour les limites de l'ennemi en temps réel
            enemy.canvasWidth = gd.width;
            enemy.canvasHeight = gd.height;

            enemy.update();
            enemy.draw(ctx, gd.faceImage);
        }

        // Bullets
        for (let i = gd.bullets.length - 1; i >= 0; i--) {
            const b = gd.bullets[i];
            b.canvasWidth = gd.width;
            b.canvasHeight = gd.height;

            b.update();
            b.draw(ctx);

            let bulletHit = false;
            for (let j = gd.enemies.length - 1; j >= 0; j--) {
                const e = gd.enemies[j];
                const dx = b.x - e.x;
                const dy = b.y - e.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < e.size / 2) {
                    if (e.hit()) {
                        gd.enemies.splice(j, 1);
                        gd.score += 100;
                        if (gd.enemies.length < 8) gd.enemies.push(new Enemy(gd.width, gd.height));
                    }
                    bulletHit = true;
                    break;
                }
            }

            if (bulletHit || !b.isAlive()) {
                gd.bullets.splice(i, 1);
            }
        }

        if (Math.random() < 0.01 && gd.enemies.length > 0) {
            gd.health -= 1;
        }

        if (scoreElRef.current) scoreElRef.current.textContent = `Score: ${gd.score}`;
        if (healthElRef.current) healthElRef.current.textContent = `❤️ ${gd.health}`;

        if (gd.health <= 0) {
            endGame();
            return;
        }

        animationFrameId.current = requestAnimationFrame(loop);
    };

    const startGame = () => {
        gameData.current.score = 0;
        gameData.current.health = 100;
        gameData.current.enemies = Array.from({ length: 5 }, () => new Enemy(gameData.current.width, gameData.current.height));
        gameData.current.bullets = [];
        gameData.current.isRunning = true;

        setGameState('playing');
        loop();
    };

    const endGame = () => {
        gameData.current.isRunning = false;
        if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        setFinalScore(gameData.current.score);
        setGameState('gameover');
    };

    const handleStartCapture = async () => {
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
            try { await (DeviceOrientationEvent as any).requestPermission(); } catch (e) { console.error(e); }
        }

        setGameState('capture');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            alert("Caméra non accessible");
            startGame();
        }
    };

    const handleCapturePhoto = () => {
        if (videoRef.current) {
            const v = videoRef.current;
            const c = document.createElement('canvas');
            c.width = v.videoWidth;
            c.height = v.videoHeight;
            c.getContext('2d')?.drawImage(v, 0, 0);

            const img = new Image();
            img.src = c.toDataURL();
            gameData.current.faceImage = img;

            const stream = v.srcObject as MediaStream;
            stream?.getTracks().forEach(t => t.stop());
            startGame();
        }
    };

    const handleShoot = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        if (gameState === 'playing') {
            const { width, height, crosshairX, crosshairY } = gameData.current;
            gameData.current.bullets.push(
                new Bullet(width / 2, height / 2, crosshairX, crosshairY, width, height)
            );
        }
    };

    return (
        // CONTENEUR PRINCIPAL : relative, w-full, h-full pour remplir le parent
        <div
            ref={containerRef}
            className="relative w-full h-full bg-black overflow-hidden font-sans select-none touch-none rounded-xl shadow-2xl"
            style={{ minHeight: '400px' }} // Ajout d'une hauteur minimale pour garantir l'affichage
        >

            {/* Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full bg-neutral-900" />

            {/* UI */}
            <div className={`absolute inset-0 pointer-events-none z-10 ${gameState !== 'playing' ? 'hidden' : ''}`}>
                <div ref={scoreElRef} className="absolute top-5 left-5 text-white text-lg md:text-2xl font-bold drop-shadow-md z-20">Score: 0</div>
                <div ref={healthElRef} className="absolute top-5 right-5 text-red-500 text-lg md:text-2xl font-bold drop-shadow-md z-20">❤️ 100</div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-[3px] border-red-600/80 rounded-full">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-red-600/80 rounded-full"></div>
                </div>

                <div
                    ref={aimArrowRef}
                    className="absolute w-0 h-0 border-l-[8px] border-r-[8px] border-l-transparent border-r-transparent border-b-[20px] border-b-yellow-400/90 origin-bottom drop-shadow-[0_0_3px_rgba(255,255,0,0.8)]"
                ></div>

                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-center text-xs md:text-sm drop-shadow-md w-full opacity-80 px-4">
                    Bouge ton téléphone pour viser !
                </div>
            </div>

            {/* Shoot Button */}
            {gameState === 'playing' && (
                <button
                    onMouseDown={handleShoot}
                    onTouchStart={handleShoot}
                    className="absolute bottom-8 right-8 w-16 h-16 md:w-20 md:h-20 bg-red-600/70 border-4 border-white rounded-full shadow-[0_4px_15px_rgba(255,0,0,0.5)] active:scale-95 transition-transform z-30"
                />
            )}

            {/* Menus (Menu, Capture, GameOver) - Adaptés avec absolute inset-0 */}
            {gameState === 'menu' && (
                <div className="absolute inset-0 bg-black/90 flex flex-col justify-center items-center z-50 p-4">
                    <h1 className="text-white text-3xl md:text-5xl mb-6 font-bold text-center drop-shadow-[3px_3px_0_rgba(255,0,0,0.5)]">
                        👾 Face Raiders
                    </h1>
                    <button
                        onClick={handleStartCapture}
                        className="bg-gradient-to-br from-indigo-500 to-purple-700 text-white px-6 py-3 rounded-xl text-lg font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        ▶️ Commencer
                    </button>
                </div>
            )}

            {gameState === 'capture' && (
                <div className="absolute inset-0 bg-black flex flex-col justify-center items-center z-50 p-4">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full max-h-[70%] object-cover border-4 border-indigo-500 rounded-lg mb-6" />
                    <button
                        onClick={handleCapturePhoto}
                        className="bg-gradient-to-br from-indigo-500 to-purple-700 text-white px-6 py-3 rounded-xl text-lg font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        📸 Capturer !
                    </button>
                </div>
            )}

            {gameState === 'gameover' && (
                <div className="absolute inset-0 bg-black/90 flex flex-col justify-center items-center z-[60] p-4">
                    <h2 className="text-red-500 text-4xl md:text-6xl font-black mb-4">GAME OVER</h2>
                    <p className="text-white text-2xl mb-8">Score: {finalScore}</p>
                    <button
                        onClick={startGame}
                        className="bg-gradient-to-br from-indigo-500 to-purple-700 text-white px-6 py-3 rounded-xl text-lg font-bold shadow-lg active:scale-95 transition-transform"
                    >
                        🔄 Rejouer
                    </button>
                </div>
            )}
        </div>
    );
}
