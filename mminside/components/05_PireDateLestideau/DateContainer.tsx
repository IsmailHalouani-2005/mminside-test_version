"use client";

import React, { useState, useEffect, useRef } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { Button } from '@/components/shared/Button';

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
            { text: "Car je suis polyvalent", pts: 15, next: 'Q2A', msg: "Intéressant… la polyvalence est souvent surestimée, mais continuez." },
            { text: "Développement web", pts: 12, next: 'Q2B', msg: "Le web… original. Presque." },
            { text: "Création numérique", pts: 12, next: 'Q2C', msg: "La création, très bien. Mais encore ?" },
            { text: "Communication", pts: 12, next: 'Q2D', msg: "La communication… tout le monde dit ça." }
        ]
    },
    'Q2A': {
        text: "La polyvalence est un mot à la mode. Que signifie-t-elle pour vous ?",
        options: [
            { text: "Savoir toucher à tout sans être expert", pts: 10, next: 'Q3', msg: "C'est honnête." },
            { text: "Pouvoir m'adapter à n'importe quel projet", pts: 15, next: 'Q3', msg: "Vous marquez un point." },
            { text: "Éviter de choisir", pts: 5, next: 'Q3', msg: "Je sens une réponse par défaut." },
            { text: "Je ne sais pas trop", pts: 3, next: 'Q3', msg: "L'indifférence est une forme de réponse." }
        ]
    },
    'Q2B': {
        text: "Pourquoi le développement web ?",
        options: [
            { text: "J'aime résoudre des problèmes", pts: 15, next: 'Q3', msg: "Enfin quelqu'un qui parle concret." },
            { text: "J'aime être sur mon ordinateur", pts: 8, next: 'Q3', msg: "Un peu léger comme argument." },
            { text: "Parce que ça recrute", pts: 10, next: 'Q3', msg: "Pragmatique, j'aime ça." },
            { text: "J'ai vu ça sur TikTok", pts: 3, next: 'Q3', msg: "Sortez d'ici. Enfin non, restons pro." }
        ]
    },
    'Q2C': {
        text: "Qu'est-ce qui vous attire dans la création numérique ?",
        options: [
            { text: "Donner du sens par le visuel", pts: 15, next: 'Q3', msg: "Une vision intéressante." },
            { text: "Utiliser des logiciels créatifs", pts: 10, next: 'Q3', msg: "L'outil ne fait pas l'artiste." },
            { text: "Éviter le code", pts: 5, next: 'Q3', msg: "Mauvais choix de combat, il y en aura." },
            { text: "Faire de jolis posts", pts: 6, next: 'Q3', msg: "On n'est pas en option Instagram." }
        ]
    },
    'Q2D': {
        text: "Pourquoi la communication ?",
        options: [
            { text: "Comprendre les publics", pts: 15, next: 'Q3', msg: "La base du métier." },
            { text: "Travailler en équipe", pts: 12, next: 'Q3', msg: "Essentiel en MMI." },
            { text: "Parler devant des gens", pts: 8, next: 'Q3', msg: "C'est un début." },
            { text: "Je ne sais pas trop", pts: 4, next: 'Q3', msg: "C'est fâcheux." }
        ]
    },
    'Q3': {
        text: "Comment réagissez-vous si je choisis votre spécialité à votre place ?",
        options: [
            { text: "Je m'adapte", pts: 10, next: 'Q4A', msg: "Voilà une réponse mature." },
            { text: "Je suis frustré mais j'essaie", pts: 7, next: 'Q4B', msg: "L'honnêteté a au moins ce mérite." },
            { text: "Je conteste", pts: 3, next: 'Q4C', msg: "Audacieux. Voyons comment." },
            { text: "Je me réorienterai", pts: 1, next: 'Q4D', msg: "Fuir n'est pas une stratégie académique." }
        ]
    },
    'Q4A': {
        text: "Comment montrez-vous votre adaptation ?",
        options: [
            { text: "Je m'investis dans les projets", pts: 15, next: 'Q5', msg: "C'est précisément ce que j'attends." },
            { text: "J'attends de voir", pts: 8, next: 'Q5', msg: "Passif, donc." },
            { text: "Je fais le minimum", pts: 3, next: 'Q5', msg: "Dommage pour vous." },
            { text: "Je subis", pts: 1, next: 'Q5', msg: "Le MMI n'est pas un calvaire." }
        ]
    },
    'Q4B': {
        text: "Que faites-vous de cette frustration ?",
        options: [
            { text: "Je la transforme en motivation", pts: 15, next: 'Q5', msg: "Très bien." },
            { text: "J'en parle", pts: 10, next: 'Q5', msg: "La communication, toujours." },
            { text: "Je la garde pour moi", pts: 5, next: 'Q5', msg: "Attention à l'explosion." },
            { text: "Je me plains", pts: 2, next: 'Q5', msg: "Ce n'est pas productif." }
        ]
    },
    'Q4C': {
        text: "Comment contestez-vous ?",
        options: [
            { text: "De manière argumentée", pts: 12, next: 'Q5', msg: "J'écoute les arguments solides." },
            { text: "Par passif-agressif", pts: 5, next: 'Q5', msg: "Très immature." },
            { text: "En ignorant", pts: 3, next: 'Q5', msg: "Le silence n'aide pas." },
            { text: "En râlant", pts: 1, next: 'Q5', msg: "Inutile." }
        ]
    },
    'Q4D': {
        text: "Vers quoi vous réorientez-vous ?",
        options: [
            { text: "Audiovisuel", pts: 10, next: 'Q5', msg: "C'est un choix cohérent." },
            { text: "Informatique", pts: 12, next: 'Q5', msg: "Plus rigoureux." },
            { text: "Marketing", pts: 11, next: 'Q5', msg: "Pourquoi pas." },
            { text: "N'importe quoi", pts: 2, next: 'Q5', msg: "Aucune ambition ?" }
        ]
    },
    'Q5': {
        text: "Selon vous, le MMI sert principalement à…",
        options: [
            { text: "Ouvrir plusieurs portes", pts: 15, next: 'Q6', msg: "C'est précisément l'objectif." },
            { text: "Trouver sa voie", pts: 12, next: 'Q6', msg: "Pas faux." },
            { text: "Obtenir un diplôme", pts: 8, next: 'Q6', msg: "Fonctionnel, mais limité." },
            { text: "Passer le temps", pts: 2, next: 'Q6', msg: "Ce n'est pas un club de loisirs." }
        ]
    },
    'Q6': {
        text: "Après le MMI, vous vous voyez plutôt…",
        options: [
            { text: "En master", pts: 10, next: 'Q7', msg: "Cohérent." },
            { text: "En école spécialisée", pts: 9, next: 'Q7', msg: "Pourquoi pas." },
            { text: "Dans le monde pro", pts: 7, next: 'Q7', msg: "Ambitieux." },
            { text: "Je ne sais pas", pts: 5, next: 'Q7', msg: "L'honnêteté, encore." }
        ]
    },
    'Q7': {
        text: "Face à cet entretien, vous êtes plutôt…",
        options: [
            { text: "Motivé", pts: 10, next: 'Q8', msg: "Ça se ressent." },
            { text: "Curieux", pts: 9, next: 'Q8', msg: "Bonne qualité." },
            { text: "Stressé", pts: 6, next: 'Q8', msg: "Normal, vous êtes jugé." },
            { text: "Blasé", pts: 3, next: 'Q8', msg: "Dommage." }
        ]
    },
    'Q8': {
        text: "Dernière question : d'où vient cette musique ?",
        options: [
            { text: "TK78 qui conduit", pts: 10, next: 'END', msg: "Vous avez les références.", img: "https://i.ytimg.com/vi/bs9aicj2szg/maxresdefault.jpg" },
            { text: "Tu payes en cash ou la directe ?", pts: 6, next: 'END', msg: "Presque.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPGMPkjeJsOELi8ivTWBpiA6ZT9vP0R2vMdQ&s" },
            { text: "Ça triche, ça triche", pts: 4, next: 'END', msg: "Non.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHH82qKPd9jg2DnTnMS95L574_FB3VKdw6pg&s" },
            { text: "Je peux pas le prouver mais…", pts: 2, next: 'END', msg: "Absolument pas.", img: "https://pbs.twimg.com/media/G21lexMXIAA-OSL.jpg" }
        ]
    }
};

export default function DateContainer() {
    const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
    const [score, setScore] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState('Q1');
    const [message, setMessage] = useState('"Entrez. Ne restez pas sur le pas de la porte."');
    const [avatar, setAvatar] = useState('👨‍🏫');
    const [flagAnimation, setFlagAnimation] = useState<'green' | 'red' | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const greenFlagSoundRef = useRef<HTMLAudioElement | null>(null);
    const redFlagSoundRef = useRef<HTMLAudioElement | null>(null);

    // Initialiser les sons au montage
    useEffect(() => {
        greenFlagSoundRef.current = new Audio('/sounds/greenflag.mp3');
        greenFlagSoundRef.current.volume = 0.6;
        redFlagSoundRef.current = new Audio('/sounds/redflag.mp3');
        redFlagSoundRef.current.volume = 0.6;
    }, []);

    // Jouer la musique quand on arrive à Q8
    useEffect(() => {
        if (currentQuestion === 'Q8' && gameState === 'playing') {
            // Créer l'audio si pas encore créé
            if (!audioRef.current) {
                audioRef.current = new Audio('/DJ Hamida Ft. Cheb Rayan & RJ - NBrik NBrik (Son Officiel).mp3');
                audioRef.current.volume = 0.5;
            }
            // Jouer la musique
            audioRef.current.play().catch(err => console.log('Autoplay bloqué:', err));
        }

        // Arrêter la musique quand on quitte Q8 ou le jeu
        return () => {
            if (audioRef.current && currentQuestion !== 'Q8') {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, [currentQuestion, gameState]);

    // Arrêter la musique à la fin du jeu
    useEffect(() => {
        if (gameState === 'end' && audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [gameState]);

    // Démarrer le jeu
    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setCurrentQuestion('Q1');
        setMessage('"Entrez. Ne restez pas sur le pas de la porte."');
        setAvatar('👨‍🏫');
    };

    // Obtenir l'emoji en fonction du score
    const getAvatarByScore = (currentScore: number) => {
        const percentage = Math.min(currentScore, 100);
        if (percentage >= 80) return '😍'; // Amoureux
        if (percentage >= 60) return '😊'; // Content
        if (percentage >= 40) return '😐'; // Neutre
        if (percentage >= 20) return '😟'; // Inquiet
        return '💔'; // Coeur brisé
    };

    // Obtenir la couleur de la barre selon le score
    const getProgressColor = (currentScore: number) => {
        const percentage = Math.min(currentScore, 100);
        if (percentage >= 80) return 'bg-green-500';
        if (percentage >= 60) return 'bg-lime-500';
        if (percentage >= 40) return 'bg-yellow-500';
        if (percentage >= 20) return 'bg-orange-500';
        return 'bg-red-500';
    };

    // Gérer le choix d'une réponse
    const handleChoice = (option: Option) => {
        const newScore = score + option.pts;
        setScore(newScore);
        setMessage(`"${option.msg}"`);

        // Mettre à jour l'avatar selon le score
        setAvatar(getAvatarByScore(newScore));

        // Déclencher l'animation de flag selon les points de la réponse
        if (option.pts >= 12) {
            // Green Flag pour les bonnes réponses (12+ points)
            setFlagAnimation('green');
            greenFlagSoundRef.current?.play().catch(err => console.log('Son bloqué:', err));
            setTimeout(() => setFlagAnimation(null), 800);
        } else if (option.pts <= 5) {
            // Red Flag pour les mauvaises réponses (5 points ou moins)
            setFlagAnimation('red');
            redFlagSoundRef.current?.play().catch(err => console.log('Son bloqué:', err));
            setTimeout(() => setFlagAnimation(null), 800);
        }

        if (option.next === 'END') {
            setGameState('end');
        } else {
            setCurrentQuestion(option.next);
        }
    };

    // Obtenir le verdict final
    const getVerdict = () => {
        const finalScore = Math.min(score, 100);
        if (finalScore >= 80) {
            return { text: '✅ MMI validé sans hésitation', color: 'bg-green-500', comment: "Impressionnant. Vous avez le profil idéal pour réussir ici. Bienvenue." };
        } else if (finalScore >= 60) {
            return { text: '⚠️ MMI validé avec réserve', color: 'bg-yellow-500', comment: "Il y a du potentiel, mais restez vigilant. Ne vous reposez pas sur vos acquis." };
        } else if (finalScore >= 40) {
            return { text: '😐 MMI toléré', color: 'bg-orange-500', comment: "C'était juste. Il va falloir prouver votre motivation dès la rentrée." };
        } else {
            return { text: '❌ MMI très incertain', color: 'bg-red-500', comment: "Je ne suis pas convaincu. Peut-être devriez-vous reconsidérer votre orientation." };
        }
    };

    // Recommencer le jeu
    const restartGame = () => {
        setCurrentQuestion('Q1');
        setScore(0);
        setMessage('"Entrez. Ne restez pas sur le pas de la porte."');
        setAvatar('👨‍🏫');
        setGameState('playing');
    };

    const currentQ = questions[currentQuestion];
    const isQ8 = currentQuestion === 'Q8';
    const verdict = getVerdict();

    return (
        <DebugWrapper title="05. Convaincre Lestidau" nextStep="06_DevinPoids">
            <div className="flex flex-col items-center w-full max-w-sm h-full gap-4">

                {/* Écran de démarrage */}
                {gameState === 'start' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center">
                        <div className="text-8xl">👨‍🏫</div>
                        <h1 className="text-2xl font-bold text-gray-800">Convaincre M. Lestidau</h1>
                        <p className="text-gray-600">Prouvez que vous méritez votre place en MMI</p>
                        <Button onClick={startGame} variant="primary" className="w-full">
                            Commencer l&apos;entretien
                        </Button>
                    </div>
                )}

                {/* Interface de jeu */}
                {gameState === 'playing' && currentQ && (
                    <>
                        {/* Animation Green/Red Flag */}
                        {flagAnimation && (
                            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 pointer-events-none animate-pulse">
                                <div className={`
                                    px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg
                                    ${flagAnimation === 'green'
                                        ? 'bg-green-500 text-white'
                                        : 'bg-red-500 text-white'}
                                `}>
                                    {flagAnimation === 'green' ? '✅ Green Flag' : '� Red Flag'}
                                </div>
                            </div>
                        )}

                        {/* Header avec avatar et barre de progression */}
                        <div className="w-full flex flex-col gap-3 border-b pb-4 border-gray-300">
                            {/* Avatar et indicateur */}
                            <div className="flex justify-between items-center">
                                <div className="text-5xl transition-all duration-300">{avatar}</div>
                                <div className="text-right">
                                    <span className="text-gray-500 text-sm">Affinité</span>
                                    <div className="text-lg font-bold text-gray-700">
                                        {Math.min(score, 100) >= 80 ? '🔥 Parfait !' :
                                            Math.min(score, 100) >= 60 ? '✨ Bien !' :
                                                Math.min(score, 100) >= 40 ? '👍 Correct' :
                                                    Math.min(score, 100) >= 20 ? '😬 Moyen...' : '💨 Critique'}
                                    </div>
                                </div>
                            </div>

                            {/* Barre de progression */}
                            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ease-out ${getProgressColor(score)}`}
                                    style={{ width: `${Math.min(score, 100)}%` }}
                                />
                            </div>
                        </div>

                        {/* Bulle de dialogue */}
                        <div className="w-full bg-blue-100 border border-blue-300 rounded-2xl p-4 min-h-[60px] flex items-center justify-center">
                            <p className="text-blue-800 italic text-center">{message}</p>
                        </div>

                        {/* Question */}
                        <div className="w-full text-center">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">{currentQ.text}</h2>
                        </div>

                        {/* Options de réponse */}
                        <div className={`w-full grid gap-3 ${isQ8 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                            {currentQ.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleChoice(option)}
                                    className="p-4 border-2 border-blue-500 bg-white hover:bg-blue-500 hover:text-white text-gray-800 rounded-xl cursor-pointer text-left transition-all duration-300 flex flex-col items-center gap-2 active:scale-95"
                                >
                                    {option.img && (
                                        <img
                                            src={option.img}
                                            alt={option.text}
                                            className="w-full max-w-[180px] h-auto rounded-lg"
                                        />
                                    )}
                                    <span className="text-sm text-center">{option.text}</span>
                                </button>
                            ))}
                        </div>
                    </>
                )}

                {/* Écran final */}
                {gameState === 'end' && (
                    <div className="flex flex-col items-center justify-center gap-6 h-full text-center">
                        <h2 className="text-2xl font-bold text-gray-800">Entretien terminé</h2>

                        {/* Score final */}
                        <div className="text-6xl font-black text-blue-600">
                            {Math.min(score, 100)}/100
                        </div>

                        {/* Badge verdict */}
                        <div className={`px-6 py-3 rounded-full ${verdict.color} text-white font-bold text-lg`}>
                            {verdict.text}
                        </div>

                        {/* Commentaire final */}
                        <p className="text-gray-600 italic px-4">
                            {verdict.comment}
                        </p>

                        <Button onClick={restartGame} variant="secondary" className="w-full mt-4">
                            Recommencer
                        </Button>
                    </div>
                )}
            </div>
        </DebugWrapper>
    );
}
