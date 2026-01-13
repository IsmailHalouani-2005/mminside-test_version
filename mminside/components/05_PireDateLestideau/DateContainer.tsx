"use client";

import React, { useState, useEffect, useRef } from 'react';

// Types
interface QuestionItem {
    q: string;
    options: string[];
    correct: number;
    images?: string[];
    isMusicStep?: boolean;
}

// Questions du jeu
const questions: QuestionItem[] = [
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

// Styles en objet
const styles = {
    container: {
        fontFamily: "'Arial', sans-serif",
        backgroundColor: '#121212',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        margin: 0,
        overflow: 'hidden' as const,
    },
    gameContainer: {
        width: '90%',
        maxWidth: '600px',
        background: '#1e1e1e',
        padding: '20px',
        borderRadius: '20px',
        border: '3px solid #333',
        textAlign: 'center' as const,
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    },
    avatarContainer: {
        fontSize: '80px',
        marginBottom: '10px',
        transition: 'all 0.3s ease',
    },
    feedbackBadge: {
        display: 'inline-block',
        padding: '5px 15px',
        borderRadius: '20px',
        fontWeight: 'bold' as const,
        marginBottom: '15px',
    },
    greenFlag: {
        background: '#2ecc71',
        color: 'white',
    },
    redFlag: {
        background: '#e74c3c',
        color: 'white',
    },
    questionBox: {
        fontSize: '1.2rem',
        marginBottom: '25px',
        minHeight: '60px',
        display: 'flex',
        flexDirection: 'column' as const,
        justifyContent: 'center',
        alignItems: 'center',
    },
    qImage: {
        width: '100%',
        height: '140px',
        objectFit: 'cover' as const,
        borderRadius: '10px',
        border: '2px solid #333',
    },
    optionsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '15px',
    },
    button: {
        padding: '15px',
        border: '2px solid #3498db',
        background: 'transparent',
        color: 'white',
        borderRadius: '10px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: '0.2s',
    },
    buttonHover: {
        background: '#3498db',
        transform: 'translateY(-2px)',
    },
    scoreDisplay: {
        marginTop: '20px',
        color: '#888',
    },
    startButton: {
        fontSize: '1.5rem',
        padding: '20px 40px',
        border: '2px solid #3498db',
        background: 'transparent',
        color: 'white',
        borderRadius: '10px',
        cursor: 'pointer',
    },
    resultScore: {
        fontSize: '3rem',
    },
};

export default function DateContainer() {
    const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
    const [score, setScore] = useState(100);
    const [currentStep, setCurrentStep] = useState(0);
    const [avatar, setAvatar] = useState('😐');
    const [feedback, setFeedback] = useState<{ text: string; type: 'green' | 'red' | null }>({ text: '', type: null });
    const [isAnswering, setIsAnswering] = useState(false);
    const [hoveredButton, setHoveredButton] = useState<number | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Jouer la musique automatiquement quand on arrive à la question musicale
    useEffect(() => {
        const currentQuestion = questions[currentStep];
        if (gameState === 'playing' && currentQuestion?.isMusicStep) {
            if (!audioRef.current) {
                audioRef.current = new Audio('/DJ Hamida Ft. Cheb Rayan & RJ - NBrik NBrik (Son Officiel).mp3');
            }
            audioRef.current.play().catch(err => console.log('Autoplay bloqué:', err));
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [currentStep, gameState]);

    // Démarrer le jeu
    const startGame = () => {
        setGameState('playing');
        setScore(100);
        setCurrentStep(0);
        setAvatar('😐');
        setFeedback({ text: '', type: null });
    };

    // Vérifier la réponse
    const checkAnswer = (selectedIndex: number) => {
        if (isAnswering) return;
        setIsAnswering(true);

        const currentQuestion = questions[currentStep];
        const isCorrect = selectedIndex === currentQuestion.correct;

        if (isCorrect) {
            setAvatar('😍');
            setFeedback({ text: 'GREEN FLAG', type: 'green' });
        } else {
            setScore(prev => Math.max(0, prev - 12));
            setAvatar('🤮');
            setFeedback({ text: 'RED FLAG', type: 'red' });
        }

        setTimeout(() => {
            if (currentStep + 1 >= questions.length) {
                setGameState('end');
            } else {
                setCurrentStep(prev => prev + 1);
            }
            setAvatar('😐');
            setFeedback({ text: '', type: null });
            setIsAnswering(false);
        }, 1500);
    };

    // Verdict final
    const getVerdict = () => {
        const finalScore = Math.min(score, 100);
        if (finalScore >= 80) {
            return { text: '✅ MMI validé sans hésitation', color: '#27ae60', comment: "Impressionnant. Vous avez le profil idéal pour réussir ici. Bienvenue." };
        } else if (finalScore >= 60) {
            return { text: '⚠️ MMI validé avec réserve', color: '#f39c12', comment: "Il y a du potentiel, mais restez vigilant. Ne vous reposez pas sur vos acquis." };
        } else if (finalScore >= 40) {
            return { text: '😐 MMI toléré', color: '#d35400', comment: "C'était juste. Il va falloir prouver votre motivation dès la rentrée." };
        } else {
            return { text: '❌ MMI refusé', color: '#e74c3c', comment: "Désolé, ce n'est pas pour cette fois. Revenez l'année prochaine." };
        }
    };

    const getFinalComment = () => {
        if (score === 100) return "Le date parfait ! Lestidaux est amoureux.";
        if (score > 70) return "Pas mal, vous survivez au MMI.";
        if (score > 40) return "Beaucoup de Red Flags... C'est limite.";
        return "Pire Date. Lestidaux vous a bloqué partout.";
    };

    const restartGame = () => {
        setCurrentStep(0);
        setScore(100);
        setAvatar('😐');
        setFeedback({ text: '', type: null });
        setGameState('playing');
    };

    return (
        <div style={styles.container}>
            <div style={styles.gameContainer}>
                {/* Écran de démarrage */}
                {gameState === 'start' && (
                    <div>
                        <h1>Prêt pour le Date ?</h1>
                        <p>Lestidaux t&apos;attend...</p>
                        <button
                            style={styles.startButton}
                            onClick={startGame}
                        >
                            Commencer le Date
                        </button>
                    </div>
                )}

                {/* Interface de jeu */}
                {gameState === 'playing' && (
                    <div>
                        <div style={styles.scoreDisplay}>
                            Score : <span>{score}</span>/100
                        </div>
                        <div style={styles.avatarContainer}>{avatar}</div>
                        {feedback.type && (
                            <div style={{
                                ...styles.feedbackBadge,
                                ...(feedback.type === 'green' ? styles.greenFlag : styles.redFlag)
                            }}>
                                {feedback.text}
                            </div>
                        )}

                        <div style={styles.questionBox}>
                            <div style={{ marginBottom: '15px' }}>{questions[currentStep].q}</div>

                            {/* Afficher les images si elles existent */}
                            {questions[currentStep].images && questions[currentStep].images!.length > 0 && (
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: questions[currentStep].images!.length > 1 ? '1fr 1fr' : '1fr',
                                    gap: '10px',
                                    width: '100%',
                                }}>
                                    {questions[currentStep].images!.map((imgUrl, idx) => (
                                        <img
                                            key={idx}
                                            src={imgUrl}
                                            alt={`Option ${idx + 1}`}
                                            style={styles.qImage}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        <div style={{
                            ...styles.optionsGrid,
                            pointerEvents: isAnswering ? 'none' : 'auto'
                        }}>
                            {questions[currentStep].options.map((opt, index) => (
                                <button
                                    key={index}
                                    style={{
                                        ...styles.button,
                                        ...(hoveredButton === index ? styles.buttonHover : {})
                                    }}
                                    onMouseEnter={() => setHoveredButton(index)}
                                    onMouseLeave={() => setHoveredButton(null)}
                                    onClick={() => checkAnswer(index)}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>

                        <p style={styles.scoreDisplay}>
                            Score actuel : <span>{Math.min(score, 100)}</span>/100
                        </p>
                    </div>
                )}

                {/* Écran final */}
                {gameState === 'end' && (
                    <div>
                        <h1>Bilan du Date</h1>
                        <p>{getFinalComment()}</p>
                        <h2 style={styles.resultScore}>{score}/100</h2>
                        <button
                            style={styles.button}
                            onClick={restartGame}
                        >
                            Recommencer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
