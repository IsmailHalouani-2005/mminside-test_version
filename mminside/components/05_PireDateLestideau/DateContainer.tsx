"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

// Types
interface Option {
    text: string;
    pts: number;
    next: string;
    msg: string;
    img?: string;
}

interface Question {
    text: string;
    options: Option[];
}

interface Questions {
    [key: string]: Question;
}

// Questions du jeu
const questions: Questions = {
    'Q1': {
        text: "Pourquoi devrais-je vous garder en MMI ?",
        options: [
            { text: "Car je suis polyvalent", pts: 15, next: 'Q2A', msg: "Intéressant…" },
            { text: "Développement web", pts: 12, next: 'Q2B', msg: "Le web… original." },
            { text: "Création numérique", pts: 12, next: 'Q2C', msg: "La création, très bien." },
            { text: "Communication", pts: 12, next: 'Q2D', msg: "La communication… classique." }
        ]
    },
    'Q2A': {
        text: "La polyvalence est un mot à la mode. Que signifie-t-elle pour vous ?",
        options: [
            { text: "Savoir toucher à tout", pts: 10, next: 'Q3', msg: "C'est honnête." },
            { text: "Pouvoir m'adapter", pts: 15, next: 'Q3', msg: "Vous marquez un point." },
            { text: "Éviter de choisir", pts: 5, next: 'Q3', msg: "Je sens une réponse par défaut." },
            { text: "Je ne sais pas", pts: 3, next: 'Q3', msg: "L'indifférence..." }
        ]
    },
    'Q2B': {
        text: "Pourquoi le développement web ?",
        options: [
            { text: "Résoudre des problèmes", pts: 15, next: 'Q3', msg: "Concret." },
            { text: "Sur mon ordinateur", pts: 8, next: 'Q3', msg: "Léger." },
            { text: "Ça recrute", pts: 10, next: 'Q3', msg: "Pragmatique." },
            { text: "Vu sur TikTok", pts: 3, next: 'Q3', msg: "Sortez d'ici." }
        ]
    },
    'Q2C': {
        text: "Qu'est-ce qui vous attire dans la création numérique ?",
        options: [
            { text: "Sens par le visuel", pts: 15, next: 'Q3', msg: "Une vision intéressante." },
            { text: "Logiciels créatifs", pts: 10, next: 'Q3', msg: "L'outil ne fait pas l'artiste." },
            { text: "Éviter le code", pts: 5, next: 'Q3', msg: "Mauvais choix." },
            { text: "Faire de jolis posts", pts: 6, next: 'Q3', msg: "Pas Instagram." }
        ]
    },
    'Q2D': {
        text: "Pourquoi la communication ?",
        options: [
            { text: "Comprendre les publics", pts: 15, next: 'Q3', msg: "La base." },
            { text: "Travailler en équipe", pts: 12, next: 'Q3', msg: "Essentiel." },
            { text: "Parler devant des gens", pts: 8, next: 'Q3', msg: "Un début." },
            { text: "Je ne sais pas", pts: 4, next: 'Q3', msg: "Fâcheux." }
        ]
    },
    'Q3': {
        text: "Comment réagissez-vous si je choisis votre spécialité à votre place ?",
        options: [
            { text: "Je m'adapte", pts: 10, next: 'Q4A', msg: "Mature." },
            { text: "Frustré mais j'essaie", pts: 7, next: 'Q4B', msg: "Honnête." },
            { text: "Je conteste", pts: 3, next: 'Q4C', msg: "Audacieux." },
            { text: "Je me réorienterai", pts: 1, next: 'Q4D', msg: "Pas une stratégie." }
        ]
    },
    'Q4A': {
        text: "Comment montrez-vous votre adaptation ?",
        options: [
            { text: "Je m'investis", pts: 15, next: 'Q5', msg: "C'est ce que j'attends." },
            { text: "J'attends de voir", pts: 8, next: 'Q5', msg: "Passif." },
            { text: "Je fais le minimum", pts: 3, next: 'Q5', msg: "Dommage." },
            { text: "Je subis", pts: 1, next: 'Q5', msg: "Pas un calvaire." }
        ]
    },
    'Q4B': {
        text: "Que faites-vous de cette frustration ?",
        options: [
            { text: "Motivation", pts: 15, next: 'Q5', msg: "Très bien." },
            { text: "J'en parle", pts: 10, next: 'Q5', msg: "Communication." },
            { text: "Je la garde", pts: 5, next: 'Q5', msg: "Attention." },
            { text: "Je me plains", pts: 2, next: 'Q5', msg: "Improductif." }
        ]
    },
    'Q4C': {
        text: "Comment contestez-vous ?",
        options: [
            { text: "Argumentée", pts: 12, next: 'Q5', msg: "J'écoute." },
            { text: "Passif-agressif", pts: 5, next: 'Q5', msg: "Immature." },
            { text: "En ignorant", pts: 3, next: 'Q5', msg: "Inutile." },
            { text: "En râlant", pts: 1, next: 'Q5', msg: "Inutile." }
        ]
    },
    'Q4D': {
        text: "Vers quoi vous réorientez-vous ?",
        options: [
            { text: "Audiovisuel", pts: 10, next: 'Q5', msg: "Cohérent." },
            { text: "Informatique", pts: 12, next: 'Q5', msg: "Rigoureux." },
            { text: "Marketing", pts: 11, next: 'Q5', msg: "Pourquoi pas." },
            { text: "N'importe quoi", pts: 2, next: 'Q5', msg: "Aucune ambition ?" }
        ]
    },
    'Q5': {
        text: "Selon vous, le MMI sert principalement à…",
        options: [
            { text: "Ouvrir des portes", pts: 15, next: 'Q6', msg: "L'objectif." },
            { text: "Trouver sa voie", pts: 12, next: 'Q6', msg: "Pas faux." },
            { text: "Un diplôme", pts: 8, next: 'Q6', msg: "Limité." },
            { text: "Passer le temps", pts: 2, next: 'Q6', msg: "Pas un club." }
        ]
    },
    'Q6': {
        text: "Après le MMI, vous vous voyez plutôt…",
        options: [
            { text: "En master", pts: 10, next: 'Q7', msg: "Cohérent." },
            { text: "École spécialisée", pts: 9, next: 'Q7', msg: "Pourquoi pas." },
            { text: "Monde pro", pts: 7, next: 'Q7', msg: "Ambitieux." },
            { text: "Je ne sais pas", pts: 5, next: 'Q7', msg: "Honnêteté." }
        ]
    },
    'Q7': {
        text: "Face à cet entretien, vous êtes plutôt…",
        options: [
            { text: "Motivé", pts: 10, next: 'Q8', msg: "Ça se ressent." },
            { text: "Curieux", pts: 9, next: 'Q8', msg: "Bonne qualité." },
            { text: "Stressé", pts: 6, next: 'Q8', msg: "Normal." },
            { text: "Blasé", pts: 3, next: 'Q8', msg: "Dommage." }
        ]
    },
    'Q8': {
        text: "Dernière question : d'où vient cette musique ?",
        options: [
            { text: "TK78 conduit", pts: 10, next: 'END', msg: "Références ok.", img: "https://i.ytimg.com/vi/bs9aicj2szg/maxresdefault.jpg" },
            { text: "Cash ou directe ?", pts: 6, next: 'END', msg: "Presque.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPGMPkjeJsOELi8ivTWBpiA6ZT9vP0R2vMdQ&s" },
            { text: "Ça triche", pts: 4, next: 'END', msg: "Non.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHH82qKPd9jg2DnTnMS95L574_FB3VKdw6pg&s" },
            { text: "Pas de preuve", pts: 2, next: 'END', msg: "Non.", img: "https://pbs.twimg.com/media/G21lexMXIAA-OSL.jpg" }
        ]
    }
};

export default function DateContainer() {
    const { goToNextStep } = useGameState();

    const [gameState, setGameState] = useState<'start' | 'playing' | 'smoke' | 'end'>('start');
    const [score, setScore] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState('Q1');
    const [message, setMessage] = useState('"Entrez. Ne restez pas sur le pas de la porte."');
    const [flagAnimation, setFlagAnimation] = useState<'green' | 'red' | null>(null);
    const [smokeCleared, setSmokeCleared] = useState(0);
    const [showRevealButton, setShowRevealButton] = useState(false);

    // Audio refs
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const greenFlagSoundRef = useRef<HTMLAudioElement | null>(null);
    const redFlagSoundRef = useRef<HTMLAudioElement | null>(null);

    // Microphone refs
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const smokeClearedRef = useRef(0);
    const animationIdRef = useRef<number | null>(null);

    // Sync smokeClearedRef
    useEffect(() => {
        smokeClearedRef.current = smokeCleared;
    }, [smokeCleared]);

    // Initialize sounds
    useEffect(() => {
        greenFlagSoundRef.current = new Audio('/sounds/greenflag.mp3');
        greenFlagSoundRef.current.volume = 0.6;
        redFlagSoundRef.current = new Audio('/sounds/redflag.mp3');
        redFlagSoundRef.current.volume = 0.6;
    }, []);

    // Play music when reaching Q8
    useEffect(() => {
        if (currentQuestion === 'Q8' && gameState === 'playing') {
            if (!audioRef.current) {
                audioRef.current = new Audio('/DJ Hamida Ft. Cheb Rayan & RJ - NBrik NBrik (Son Officiel).mp3');
                audioRef.current.volume = 0.5;
            }
            audioRef.current.play().catch(err => console.log('Autoplay bloqué:', err));
        }

        return () => {
            if (audioRef.current && currentQuestion !== 'Q8') {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, [currentQuestion, gameState]);

    // Stop music on game end
    useEffect(() => {
        if ((gameState === 'end' || gameState === 'smoke') && audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [gameState]);

    // Stop microphone helper
    const stopMicrophone = useCallback(() => {
        if (animationIdRef.current) {
            cancelAnimationFrame(animationIdRef.current);
            animationIdRef.current = null;
        }
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (audioContextRef.current) {
            audioContextRef.current.close();
            audioContextRef.current = null;
        }
    }, []);

    // Initialize microphone for smoke screen
    const initMicrophone = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            audioContextRef.current = audioContext;

            if (audioContext.state === 'suspended') {
                await audioContext.resume();
            }

            const analyser = audioContext.createAnalyser();
            analyserRef.current = analyser;

            const microphone = audioContext.createMediaStreamSource(stream);
            microphone.connect(analyser);

            analyser.fftSize = 512;
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            const checkVolume = () => {
                if (smokeClearedRef.current >= 100) {
                    stopMicrophone();
                    setShowRevealButton(true);
                    return;
                }

                analyser.getByteFrequencyData(dataArray);
                let values = 0;
                for (let i = 0; i < bufferLength; i++) {
                    values += dataArray[i];
                }
                const average = values / bufferLength;

                // Detect blowing (generates high frequencies)
                if (average > 25) {
                    setSmokeCleared(prev => {
                        const newValue = Math.min(100, prev + 2);
                        if (newValue >= 100) {
                            setShowRevealButton(true);
                        }
                        return newValue;
                    });
                }
                animationIdRef.current = requestAnimationFrame(checkVolume);
            };

            checkVolume();
        } catch (err) {
            console.error("Erreur micro:", err);
            // If microphone fails, show reveal button directly
            setSmokeCleared(100);
            setShowRevealButton(true);
        }
    }, [stopMicrophone]);

    // Start game
    const startGame = () => {
        setScore(0);
        setCurrentQuestion('Q1');
        setSmokeCleared(0);
        setShowRevealButton(false);
        setMessage('"Entrez. Ne restez pas sur le pas de la porte."');
        setGameState('playing');
    };

    // Get avatar by score
    const getAvatarByScore = (currentScore: number) => {
        const percentage = Math.min(currentScore, 100);
        if (percentage >= 80) return '😍';
        if (percentage >= 50) return '😊';
        return '😟';
    };

    // Get affinity text
    const getAffinityText = (currentScore: number) => {
        const percentage = Math.min(currentScore, 100);
        if (percentage >= 80) return '🔥 Parfait !';
        if (percentage >= 50) return '✨ Bien !';
        return '😬 Moyen...';
    };

    // Get progress bar color
    const getProgressColor = (currentScore: number) => {
        const percentage = Math.min(currentScore, 100);
        if (percentage >= 80) return 'bg-green-500';
        if (percentage >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    // Handle choice
    const handleChoice = (option: Option) => {
        const newScore = score + option.pts;
        setScore(newScore);
        setMessage(`"${option.msg}"`);

        // Flag animation
        if (option.pts >= 12) {
            setFlagAnimation('green');
            greenFlagSoundRef.current?.play().catch(() => { });
            setTimeout(() => setFlagAnimation(null), 800);
        } else if (option.pts <= 5) {
            setFlagAnimation('red');
            redFlagSoundRef.current?.play().catch(() => { });
            setTimeout(() => setFlagAnimation(null), 800);
        }

        if (option.next === 'END') {
            prepareSmokeScreen();
        } else {
            setCurrentQuestion(option.next);
        }
    };

    // Prepare smoke screen
    const prepareSmokeScreen = () => {
        setGameState('smoke');
        initMicrophone();
    };

    // Finalize game
    const finalizeGame = () => {
        stopMicrophone();
        setGameState('end');
    };

    // Get verdict
    const getVerdict = () => {
        const finalScore = Math.min(score, 100);
        if (finalScore >= 80) {
            return {
                text: '✅ MMI validé',
                color: 'bg-green-500',
                comment: "Impressionnant. Bienvenue en MMI !"
            };
        } else if (finalScore >= 60) {
            return {
                text: '⚠️ Admis avec réserve',
                color: 'bg-yellow-500',
                comment: "Il y a du potentiel, mais soyez plus convaincant à l'avenir."
            };
        } else {
            return {
                text: '❌ Refusé',
                color: 'bg-red-500',
                comment: "L'entretien n'a pas été concluant. Bon courage pour la suite."
            };
        }
    };

    const currentQ = questions[currentQuestion];
    const isQ8 = currentQuestion === 'Q8';
    const verdict = getVerdict();

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stopMicrophone();
        };
    }, [stopMicrophone]);

    return (
        <DebugWrapper title="05. Convaincre Lestidau" nextStep="06_DevinPoids">
            <div className="relative w-full max-w-sm mx-auto min-h-[600px] bg-white rounded-3xl shadow-2xl border-4 border-gray-200 overflow-hidden flex flex-col">

                {/* Flag animation container */}
                {flagAnimation && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
                        <div
                            className={`px-4 py-2 rounded-full text-xs font-bold shadow-lg animate-pulse ${flagAnimation === 'green'
                                    ? 'bg-green-500 text-white'
                                    : 'bg-red-500 text-white'
                                }`}
                        >
                            {flagAnimation === 'green' ? '✅ Green Flag' : '🚩 Red Flag'}
                        </div>
                    </div>
                )}

                {/* SMOKE SCREEN */}
                {gameState === 'smoke' && (
                    <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center p-8 text-center bg-zinc-800">
                        {/* Smoke overlay */}
                        <div
                            className="absolute inset-0 transition-opacity duration-300"
                            style={{
                                opacity: Math.max(0, 1 - (smokeCleared / 100)),
                                background: 'radial-gradient(circle, #71717a 0%, #3f3f46 100%)',
                                filter: 'blur(8px)'
                            }}
                        />

                        {/* Content */}
                        <div className="relative z-[110] flex flex-col items-center">
                            <div className="text-6xl mb-4">🌬️</div>
                            <h2 className="text-white text-xl font-bold mb-2">Trop de fumée !</h2>
                            <p className="text-zinc-300 text-sm mb-6">
                                Soufflez sur votre micro pour dissiper la fumée et voir le résultat...
                            </p>

                            {/* Progress bar */}
                            <div className="w-48 h-2 bg-zinc-700 rounded-full overflow-hidden mb-8">
                                <div
                                    className="h-full bg-blue-400 transition-all duration-200"
                                    style={{ width: `${smokeCleared}%` }}
                                />
                            </div>

                            {/* Reveal button */}
                            {showRevealButton && (
                                <button
                                    onClick={finalizeGame}
                                    className="bg-white text-zinc-900 px-6 py-3 rounded-xl font-bold shadow-xl animate-bounce"
                                >
                                    Découvrir mon résultat
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* START SCREEN */}
                {gameState === 'start' && (
                    <div className="flex flex-col items-center justify-center flex-grow p-8 text-center">
                        <div className="text-8xl mb-6">👨‍🏫</div>
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">Convaincre M. Lestidau</h1>
                        <p className="text-gray-600 mb-8">Prouvez que vous méritez votre place en MMI</p>
                        <Button
                            onClick={startGame}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl"
                        >
                            Commencer l&apos;entretien
                        </Button>
                    </div>
                )}

                {/* PLAYING SCREEN */}
                {gameState === 'playing' && currentQ && (
                    <div className="flex flex-col p-6 flex-grow">
                        {/* Header with avatar and progress */}
                        <div className="w-full flex flex-col gap-3 border-b pb-4 border-gray-200 mb-4">
                            <div className="flex justify-between items-center">
                                <div className="text-5xl transition-all duration-300">
                                    {getAvatarByScore(score)}
                                </div>
                                <div className="text-right">
                                    <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">
                                        Affinité
                                    </span>
                                    <div className="text-lg font-bold text-gray-700">
                                        {getAffinityText(score)}
                                    </div>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                                <div
                                    className={`h-full transition-all duration-500 ${getProgressColor(score)}`}
                                    style={{ width: `${Math.min(score, 100)}%` }}
                                />
                            </div>
                        </div>

                        {/* Dialogue bubble */}
                        <div className="w-full bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6 min-h-[80px] flex items-center justify-center">
                            <p className="text-blue-800 italic text-center text-sm">{message}</p>
                        </div>

                        {/* Question */}
                        <h2 className="text-lg font-bold text-gray-800 mb-6 text-center">
                            {currentQ.text}
                        </h2>

                        {/* Options */}
                        <div className={`grid gap-3 flex-grow ${isQ8 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                            {currentQ.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleChoice(option)}
                                    className="p-3 border-2 border-blue-500 bg-white hover:bg-blue-500 hover:text-white text-gray-800 rounded-xl transition-all flex flex-col items-center gap-2 active:scale-95 text-sm font-medium"
                                >
                                    {option.img && (
                                        <img
                                            src={option.img}
                                            alt={option.text}
                                            className="w-full h-24 object-cover rounded-lg"
                                        />
                                    )}
                                    <span>{option.text}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* END SCREEN */}
                {gameState === 'end' && (
                    <div className="flex flex-col items-center justify-center flex-grow p-8 text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Entretien terminé</h2>

                        {/* Final score */}
                        <div className="text-7xl font-black text-blue-600 mb-6">
                            {Math.min(score, 100)}/100
                        </div>

                        {/* Verdict badge */}
                        <div className={`px-6 py-3 rounded-full text-white font-bold text-lg mb-4 shadow-md ${verdict.color}`}>
                            {verdict.text}
                        </div>

                        {/* Final comment */}
                        <p className="text-gray-600 italic mb-8 px-4">
                            {verdict.comment}
                        </p>

                        <Button
                            onClick={startGame}
                            className="w-full bg-gray-800 hover:bg-black text-white font-bold py-4 rounded-xl mb-4"
                        >
                            Recommencer
                        </Button>

                        <Button
                            onClick={() => goToNextStep('06_DevinPoids')}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl"
                        >
                            Continuer ➡️
                        </Button>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
