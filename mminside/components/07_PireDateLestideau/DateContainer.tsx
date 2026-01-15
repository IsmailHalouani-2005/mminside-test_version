"use client";

import React, { useState, useEffect, useRef } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

// Types
interface Question {
    q: string;
    options: string[];
    correct: number;
    images?: string[];
    isMusicStep?: boolean;
}

// Questions du jeu
const questions: Question[] = [
    { q: "Pourquoi devrais-je vous garder en MMI ?", options: ["Car je suis polyvalent", "Je sais Coder", "Je sais communiquer", "Je sais faire du montage"], correct: 0 },
    { q: "Quels étaient les mots du rébus ?", options: ["Secrétariat", "Les Sousous", "Sécrétion", "Mme Mercier"], correct: 0 },
    { q: "Rappelez-moi les 4 endroits vus avec le Geoguessr ?", options: ["MMI, RU, BU, Bureau", "McDo, KFC, Burger King", "Paris, Lyon, Marseille", "Le sous-sol de l'IUT"], correct: 0 },
    { q: "Petit mot pour me séduire...", options: ["Je déteste Wordpress", "J'adore Wordpress", "i love MMI", "Vous êtes charmant"], correct: 1 },
    { q: "Créa : Comment s'appelle les 3 petits traits ?", options: ["Les 3 Traits ZBI", "Barre de Menu", "Un menu burger", "Le bouton Menu"], correct: 2 },
    { q: "Dev : Tu oublies le ';' à la fin de 'Je t'aime'. Que se passe-t-il ?", options: ["Erreurs logiques", "Erreur de Sexapotisation", "Erreurs d'exécution", "Il y a une erreur de syntaxe"], correct: 3 },
    { q: "Com : Quel réseau pour une pub virale ?", options: ["Snapchat", "TIKTOK", "Instagram", "Chattroulette"], correct: 1 },
    { q: "Est-ce que vous avez hacké mon emploi du temps ?", options: ["Pour éviter de vous voir", "Oui je veux vous saboter", "Non je ferai pas", "Oui pour rester avec vous"], correct: 3 },
    {
        q: "D'où vient cette musique ?",
        images: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXVhu5tkzdt1dr4mODn0m11TPnDFFM_jnJyA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNzUE3SkZWqkjcAGBQ7pUqWTNWorLdqNjsJw&s",
            "https://pbs.twimg.com/ext_tw_video_thumb/1501300321636728833/pu/img/xKI95Ns9YoH8BYiF.jpg",
            "https://i.redd.it/kbpb1xffhadf1.jpeg"
        ],
        options: ["Meme TK78 Conduit", "Meme paye en cash", "Meme sa triche", "Meme du mec qui observe"],
        correct: 0,
        isMusicStep: true
    },
    {
        q: "À quel joueur appartient cette coupe de cheveux ?",
        images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTee0hCIR-9NI8gLqOD9oK_QuAFQ946jLKuCA&s"],
        options: ["R9", "Messi", "Sadio Mané", "Kanté"],
        correct: 2
    }
];

export default function DateContainer() {
    const { nextStep } = useGameState();
    const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
    const [score, setScore] = useState(100);
    const [currentStep, setCurrentStep] = useState(0);
    const [avatar, setAvatar] = useState('😐');
    const [feedback, setFeedback] = useState<{ text: string; type: 'green' | 'red' | null }>({ text: '', type: null });
    const [isAnswering, setIsAnswering] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Jouer la musique automatiquement quand on arrive à la question musicale
    useEffect(() => {
        const currentQuestion = questions[currentStep];
        if (gameState === 'playing' && currentQuestion?.isMusicStep) {
            if (!audioRef.current) {
                audioRef.current = new Audio('/DJ Hamida Ft. Cheb Rayan & RJ - NBrik NBrik (Son Officiel).mp3');
            }
            audioRef.current.play().catch(err => console.log('Autoplay bloqué:', err));
        } else {
            // Arrêter la musique si on passe à une autre question
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        }

        // Cleanup: arrêter la musique si le composant est démonté
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [currentStep, gameState]);

    const startGame = () => {
        setGameState('playing');
    };

    const checkAnswer = (choice: number) => {
        if (isAnswering) return;
        setIsAnswering(true);

        const qData = questions[currentStep];

        if (choice === qData.correct) {
            setAvatar('🥰');
            setFeedback({ text: 'GREEN FLAG', type: 'green' });
        } else {
            setScore(prev => Math.max(0, prev - 12));
            setAvatar('🤮');
            setFeedback({ text: 'RED FLAG', type: 'red' });
        }

        setTimeout(() => {
            if (currentStep + 1 >= questions.length) {
                setGameState('end');
                // Ensure music stops at end
                if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                }
            } else {
                setCurrentStep(prev => prev + 1);
            }
            setAvatar('😐');
            setFeedback({ text: '', type: null });
            setIsAnswering(false);
        }, 1500);
    };

    const getFinalComment = () => {
        if (score === 100) return "Le date parfait ! Lestidaux est amoureux.";
        if (score > 70) return "Pas mal, vous survivez au MMI.";
        if (score > 40) return "Beaucoup de Red Flags... C'est limite.";
        return "Pire Date. Lestidaux vous a bloqué partout.";
    };

    const restartGame = () => {
        setScore(100);
        setCurrentStep(0);
        setAvatar('😐');
        setFeedback({ text: '', type: null });
        setGameState('start');
    };

    return (
        <DebugWrapper title="05. Le Pire Date de Lestideau" nextStep="06_DevinPoids">
            <div className="flex flex-col items-center w-full max-w-md mx-auto">
                {/* Écran de démarrage */}
                {gameState === 'start' && (
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="text-6xl">🌹</div>
                        <h2 className="text-xl font-bold">Prêt pour le Date ?</h2>
                        <p className="text-gray-500">Lestidaux t&apos;attend... Ne le déçois pas.</p>
                        <Button onClick={startGame}>
                            Commencer le Date
                        </Button>
                    </div>
                )}

                {/* Interface de jeu */}
                {gameState === 'playing' && (
                    <div className="w-full flex flex-col gap-4">
                        {/* Status Bar */}
                        <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">{avatar}</span>
                                <span className={`font-bold ${feedback.type === 'green' ? 'text-green-500' : 'text-red-500'}`}>
                                    {feedback.text}
                                </span>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-xs text-gray-500">Barre d'amour</span>
                                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-300 ${score > 50 ? 'bg-pink-500' : 'bg-red-500'}`}
                                        style={{ width: `${score}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Question */}
                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm text-center">
                            <p className="text-lg font-medium mb-4">{questions[currentStep].q}</p>

                            {/* Images Grid if any */}
                            {questions[currentStep].images && questions[currentStep].images!.length > 0 && (
                                <div className={`grid gap-2 mb-4 ${questions[currentStep].images!.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                                    {questions[currentStep].images!.map((imgUrl, idx) => (
                                        <div key={idx} className="aspect-square relative rounded-lg overflow-hidden border border-gray-200">
                                            <img
                                                src={imgUrl}
                                                alt={`Option ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Options */}
                        <div className={`grid gap-3 ${isAnswering ? 'opacity-50 pointer-events-none' : ''}`}>
                            {questions[currentStep].options.map((opt, index) => (
                                <button
                                    key={index}
                                    onClick={() => checkAnswer(index)}
                                    className="w-full p-4 rounded-xl border-2 border-gray-100 hover:border-pink-300 hover:bg-pink-50 text-left transition-all active:scale-[0.98] text-sm sm:text-base font-medium text-gray-700"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Écran final */}
                {gameState === 'end' && (
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="text-6xl">{score > 50 ? '❤️' : '💔'}</div>
                        <h2 className="text-2xl font-bold">{score}/100</h2>
                        <p className="text-gray-600 font-medium px-4">{getFinalComment()}</p>
                        
                        <div className="flex flex-col gap-2 w-full">
                            <Button onClick={() => nextStep()} className="bg-newGreen hover:bg-green-600">
                                Continuer
                            </Button>
                            <Button onClick={restartGame} variant="secondary">
                                Recommencer
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
