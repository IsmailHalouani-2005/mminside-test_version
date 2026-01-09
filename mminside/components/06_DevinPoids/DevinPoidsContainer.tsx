"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Styles
const styles = {
    body: {
        fontFamily: "-apple-system, sans-serif",
        textAlign: 'center' as const,
        background: '#121212',
        color: 'white',
        margin: 0,
        padding: '20px',
        display: 'flex',
        justifyContent: 'center',
        minHeight: '100vh',
    },
    gameCard: {
        background: '#1e1e1e',
        padding: '20px',
        borderRadius: '25px',
        width: '100%',
        maxWidth: '400px',
        position: 'relative' as const,
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    },
    timer: {
        fontSize: '2.5rem',
        fontWeight: 'bold' as const,
        color: '#ff4757',
        textShadow: '0 0 10px rgba(255, 71, 87, 0.5)',
        marginBottom: '5px',
    },
    progress: {
        fontSize: '1rem',
        color: '#ffa502',
        marginBottom: '15px',
        fontWeight: 'bold' as const,
    },
    image: {
        width: '100%',
        aspectRatio: '1/1',
        objectFit: 'cover' as const,
        borderRadius: '20px',
        border: '2px solid #333',
        WebkitTouchCallout: 'none' as const,
        userSelect: 'none' as const,
    },
    controls: {
        margin: '25px 0',
        display: 'flex',
        gap: '10px',
    },
    input: {
        padding: '15px',
        width: '85px',
        fontSize: '24px',
        border: 'none',
        borderRadius: '12px',
        textAlign: 'center' as const,
        background: '#2f3542',
        color: 'white',
        outline: 'none',
    },
    button: {
        padding: '15px',
        fontSize: '18px',
        fontWeight: 'bold' as const,
        background: '#3742fa',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        flexGrow: 1,
        cursor: 'pointer',
    },
    message: {
        fontSize: '1.2rem',
        fontWeight: 'bold' as const,
        margin: '15px 0',
        minHeight: '1.5em',
    },
    easterEgg: {
        position: 'absolute' as const,
        top: '120px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.95)',
        color: 'black',
        padding: '8px 18px',
        borderRadius: '25px',
        fontSize: '14px',
        zIndex: 10,
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    },
    finalScreen: {
        padding: '20px 0',
    },
    scoreVal: {
        fontSize: '4rem',
        display: 'block',
        margin: '10px 0',
        color: '#2ed573',
    },
    replayButton: {
        background: '#2ed573',
        width: '100%',
        marginTop: '20px',
        padding: '15px',
        fontSize: '18px',
        fontWeight: 'bold' as const,
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
    },
};

export default function DevinPoidsContainer() {
    const [gameState, setGameState] = useState<'playing' | 'end'>('playing');
    const [poidsJuste, setPoidsJuste] = useState(0);
    const [imageActuelle, setImageActuelle] = useState(1);
    const [tempsRestant, setTempsRestant] = useState(120);
    const [erreursTotal, setErreursTotal] = useState(0);
    const [instruction, setInstruction] = useState("Trouve le poids (1-50 Mo)");
    const [instructionColor, setInstructionColor] = useState("white");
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
        setInstructionColor("white");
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
            setInstructionColor("#ffa502");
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
        <div style={styles.body}>
            <div style={styles.gameCard}>
                {/* Contenu du jeu */}
                {gameState === 'playing' && (
                    <div>
                        <div style={styles.timer}>{formatTime(tempsRestant)}</div>
                        <div style={styles.progress}>
                            Progression : <span>{imageActuelle}</span> / 3
                        </div>

                        {/* Easter Egg */}
                        {showEasterEgg && (
                            <div style={styles.easterEgg}>
                                🔍 Fichier : <span>{poidsJuste}</span> Mo
                            </div>
                        )}

                        {imageSrc && (
                            <img
                                src={imageSrc}
                                alt="Image à deviner"
                                style={styles.image}
                                onMouseDown={startPress}
                                onMouseUp={endPress}
                                onTouchStart={startPress}
                                onTouchEnd={endPress}
                                draggable={false}
                            />
                        )}

                        <div style={{ ...styles.message, color: instructionColor }}>
                            {instruction}
                        </div>

                        <div style={styles.controls}>
                            <input
                                ref={inputRef}
                                type="number"
                                inputMode="numeric"
                                placeholder="?"
                                value={guessValue}
                                onChange={(e) => setGuessValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                style={styles.input}
                            />
                            <button style={styles.button} onClick={jouer}>
                                Valider
                            </button>
                        </div>
                    </div>
                )}

                {/* Écran final */}
                {gameState === 'end' && (
                    <div style={styles.finalScreen}>
                        <h2>Challenge Terminé</h2>
                        <span style={styles.scoreVal}>{finalScore}/100</span>
                        <p style={{ color: '#a4b0be' }}>
                            Temps restant : {tempsRestant}s<br />
                            Erreurs commises : {erreursTotal}
                        </p>
                        <button style={styles.replayButton} onClick={rejouer}>
                            Rejouer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
