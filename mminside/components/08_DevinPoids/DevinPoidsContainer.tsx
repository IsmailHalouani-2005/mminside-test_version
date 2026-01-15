"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';
import { useGameState } from '@/hooks/useGameState';

export default function DevinPoidsContainer() {
    const { nextStep } = useGameState();
    const [gameState, setGameState] = useState<'playing' | 'end'>('playing');
    const [poidsJuste, setPoidsJuste] = useState(0);
    const [imageActuelle, setImageActuelle] = useState(1);
    const [tempsRestant, setTempsRestant] = useState(120);
    const [erreursTotal, setErreursTotal] = useState(0);
    const [instruction, setInstruction] = useState("Trouve le poids (1-50 Mo)");
    const [instructionColor, setInstructionColor] = useState("text-black");
    const [guessValue, setGuessValue] = useState("");
    const [imageSrc, setImageSrc] = useState("");
    const [showEasterEgg, setShowEasterEgg] = useState(false);
    const [finalScore, setFinalScore] = useState(0);

    const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Initialiser une nouvelle image
    const initImage = useCallback(() => {
        const nouveauPoids = Math.floor(Math.random() * 50) + 1;
        setPoidsJuste(nouveauPoids);
        setImageSrc(`https://picsum.photos/600/600?random=${Math.random()}`);
        setInstruction("Trouve le poids (1-50 Mo)");
        setInstructionColor("text-black");
    }, []);

    // Initialisation au démarrage
    useEffect(() => {
        initImage();
    }, [initImage]);

    // Timer
    useEffect(() => {
        if (gameState !== 'playing') return;

        const timerInterval = setInterval(() => {
            setTempsRestant(prev => {
                if (prev <= 1) {
                    clearInterval(timerInterval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerInterval);
    }, [gameState]);

    // Fin de partie quand le temps est écoulé
    useEffect(() => {
        if (tempsRestant <= 0 && gameState === 'playing') {
            finPartie();
        }
    }, [tempsRestant, gameState]);

    // Formater le temps
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Jouer (valider la réponse)
    const jouer = () => {
        const valeur = parseInt(guessValue);
        if (isNaN(valeur)) return;

        if (valeur === poidsJuste) {
            if (imageActuelle < 3) {
                setImageActuelle(prev => prev + 1);
                initImage();
            } else {
                finPartie();
            }
        } else {
            setErreursTotal(prev => prev + 1);
            if (valeur < poidsJuste) {
                setInstruction("C'est PLUS ! ⬆️");
            } else {
                setInstruction("C'est MOINS ! ⬇️");
            }
            setInstructionColor("text-orange-500");
        }
        setGuessValue("");
        inputRef.current?.focus();
    };

    // Fin de partie
    const finPartie = () => {
        setGameState('end');

        // Calcul du score sur 100
        const scoreTemps = Math.floor((tempsRestant / 120) * 60);
        const scorePrecision = Math.max(0, 40 - (erreursTotal * 4));

        const total = tempsRestant <= 0
            ? Math.floor(scorePrecision / 2)
            : scoreTemps + scorePrecision;

        setFinalScore(total);
    };

    // Rejouer
    const rejouer = () => {
        setGameState('playing');
        setImageActuelle(1);
        setTempsRestant(120);
        setErreursTotal(0);
        setGuessValue("");
        initImage();
    };

    // Easter Egg (pression longue)
    const startPress = () => {
        pressTimerRef.current = setTimeout(() => {
            setShowEasterEgg(true);
            if (navigator.vibrate) navigator.vibrate(70);
            setTimeout(() => setShowEasterEgg(false), 1500);
        }, 1000);
    };

    const endPress = () => {
        if (pressTimerRef.current) {
            clearTimeout(pressTimerRef.current);
        }
    };

    // Gérer la touche Entrée
    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            jouer();
        }
    };

    return (
        <DebugWrapper title="06. Le Juste Poids" nextStep="FIN">
            <div className="flex flex-col items-center w-full max-w-sm h-full gap-4 relative">

                {gameState === 'playing' && (
                    <>
                        {/* Header Stats */}
                        <div className="w-full flex justify-between items-end border-b pb-2 border-gray-200 mb-4">
                            <span className="text-3xl font-bold text-red-500 dropping-shadow">{formatTime(tempsRestant)}</span>
                            <span className="text-orange-500 font-bold">Image {imageActuelle} / 3</span>
                        </div>

                        {/* Nolan's Intro */}
                        <div className="bg-gray-100 p-4 rounded-xl border border-gray-200 mb-4 w-full">
                            <p className="text-sm text-gray-700 italic">
                                <span className="font-bold text-newGreen not-italic block mb-1">Nolan :</span>
                                "Un bon MMI doit savoir optimiser ses assets. Voyons si vous avez le compas dans l'œil... Devinez le poids de ces fichiers pour tester votre intuition."
                            </p>
                        </div>

                        {/* Image Container */}
                        <div className="w-full aspect-square relative group">
                            {showEasterEgg && (
                                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 text-black px-4 py-2 rounded-full font-bold shadow-lg z-10 animate-bounce">
                                    🔍 Fichier : {poidsJuste} Mo
                                </div>
                            )}

                            {imageSrc && (
                                <img
                                    src={imageSrc}
                                    alt="Image à deviner"
                                    className="w-full h-full object-cover rounded-2xl border-2 border-gray-200 shadow-xl select-none"
                                    onMouseDown={startPress}
                                    onMouseUp={endPress}
                                    onTouchStart={startPress}
                                    onTouchEnd={endPress}
                                    draggable={false}
                                />
                            )}
                        </div>

                        {/* Controls */}
                        <div className="w-full flex flex-col gap-3">
                            <div className={`text-center text-lg font-bold min-h-[1.5em] transition-colors ${instructionColor}`}>
                                {instruction}
                            </div>

                            <div className="flex gap-2 w-full">
                                <input
                                    ref={inputRef}
                                    type="number"
                                    inputMode="numeric"
                                    placeholder="?"
                                    value={guessValue}
                                    onChange={(e) => setGuessValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-24 p-3 rounded-xl bg-gray-100 text-black text-center text-2xl font-bold border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                                <Button onClick={jouer} variant="primary" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                                    Valider
                                </Button>
                            </div>
                        </div>
                    </>
                )}

                {/* Écran final */}
                {gameState === 'end' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center">
                        <h2 className="text-2xl font-bold text-black">Challenge Terminé</h2>
                        <div className="text-6xl font-black text-green-500">{finalScore}/100</div>
                        <p className="text-gray-600">
                            Temps restant : {tempsRestant}s<br />
                            Erreurs commises : {erreursTotal}
                        </p>
                        
                        <div className="flex flex-col gap-2 w-full">
                            <Button onClick={() => nextStep()} className="bg-newGreen hover:bg-green-600 text-white">
                                Continuer
                            </Button>
                            <Button onClick={rejouer} variant="secondary" className="w-full">
                                Rejouer
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
