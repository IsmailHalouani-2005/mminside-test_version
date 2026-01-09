"use client";

import React, { useState } from 'react';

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

// Questions du jeu - Structure arborescente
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

// Styles
const styles: { [key: string]: React.CSSProperties } = {
    body: {
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: '#f4f4f9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        margin: 0,
    },
    gameContainer: {
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        width: '90%',
        maxWidth: '600px',
        textAlign: 'center',
    },
    avatarArea: {
        fontSize: '4rem',
        marginBottom: '1rem',
    },
    bubble: {
        background: '#e8f4fd',
        padding: '1rem',
        borderRadius: '15px',
        marginBottom: '2rem',
        position: 'relative',
        border: '1px solid #d1e9f9',
        minHeight: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontStyle: 'italic',
        color: '#2c3e50',
    },
    questionText: {
        fontWeight: 'bold',
        fontSize: '1.2rem',
        marginBottom: '1.5rem',
        color: '#2c3e50',
    },
    options: {
        display: 'grid',
        gap: '10px',
    },
    optionsQ8: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
    },
    button: {
        padding: '12px 20px',
        border: '2px solid #3498db',
        background: 'white',
        color: '#3498db',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: 'all 0.3s',
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
    },
    buttonHover: {
        background: '#3498db',
        color: 'white',
    },
    optionImg: {
        width: '100%',
        maxWidth: '200px',
        height: 'auto',
        borderRadius: '4px',
        marginBottom: '5px',
    },
    scoreDisplay: {
        marginTop: '20px',
        color: '#888',
        fontSize: '0.8rem',
    },
    scoreBox: {
        fontSize: '3rem',
        fontWeight: 'bold',
        margin: '1rem 0',
        color: '#2c3e50',
    },
    badge: {
        padding: '10px 20px',
        borderRadius: '20px',
        color: 'white',
        fontWeight: 'bold',
        display: 'inline-block',
    },
    finalComment: {
        marginTop: '20px',
        color: '#555',
    },
    restartButton: {
        marginTop: '30px',
        padding: '12px 24px',
        border: '2px solid #3498db',
        background: 'white',
        color: '#3498db',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        transition: 'all 0.3s',
    },
    title: {
        color: '#2c3e50',
        marginBottom: '1rem',
    },
};

export default function DateContainer() {
    const [currentQuestion, setCurrentQuestion] = useState('Q1');
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState('"Entrez. Ne restez pas sur le pas de la porte."');
    const [gameState, setGameState] = useState<'playing' | 'end'>('playing');
    const [hoveredButton, setHoveredButton] = useState<number | null>(null);

    // Calcul de l'avatar selon le score
    const getAvatar = () => {
        if (score > 80) return '😏';
        if (score > 50) return '🙂';
        return '👨‍🏫';
    };

    // Gestion du choix
    const handleChoice = (option: Option) => {
        const newScore = score + option.pts;
        setScore(newScore);
        setMessage(`"${option.msg}"`);

        if (option.next === 'END') {
            setGameState('end');
        } else {
            setCurrentQuestion(option.next);
        }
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
            return { text: '❌ MMI très incertain', color: '#c0392b', comment: "Je ne suis pas convaincu. Peut-être devriez-vous reconsidérer votre orientation." };
        }
    };

    // Redémarrer le jeu
    const restartGame = () => {
        setCurrentQuestion('Q1');
        setScore(0);
        setMessage('"Entrez. Ne restez pas sur le pas de la porte."');
        setGameState('playing');
    };

    const currentQ = questions[currentQuestion];
    const isQ8 = currentQuestion === 'Q8';

    return (
        <div style={styles.body}>
            <div style={styles.gameContainer}>
                {/* Écran de jeu */}
                {gameState === 'playing' && (
                    <div>
                        <div style={styles.avatarArea}>{getAvatar()}</div>
                        <div style={styles.bubble}>{message}</div>
                        <div style={styles.questionText}>{currentQ.text}</div>

                        <div style={isQ8 ? styles.optionsQ8 : styles.options}>
                            {currentQ.options.map((option, index) => (
                                <button
                                    key={index}
                                    style={{
                                        ...styles.button,
                                        ...(hoveredButton === index ? styles.buttonHover : {}),
                                    }}
                                    onMouseEnter={() => setHoveredButton(index)}
                                    onMouseLeave={() => setHoveredButton(null)}
                                    onClick={() => handleChoice(option)}
                                >
                                    {option.img && (
                                        <img
                                            src={option.img}
                                            alt={option.text}
                                            style={styles.optionImg}
                                        />
                                    )}
                                    <span>{option.text}</span>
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
                        <h2 style={styles.title}>Entretien terminé</h2>
                        <div style={styles.scoreBox}>{Math.min(score, 100)}/100</div>
                        <div style={{ ...styles.badge, backgroundColor: getVerdict().color }}>
                            {getVerdict().text}
                        </div>
                        <p style={styles.finalComment}>{getVerdict().comment}</p>
                        <button
                            style={{
                                ...styles.restartButton,
                                ...(hoveredButton === -1 ? { background: '#3498db', color: 'white' } : {}),
                            }}
                            onMouseEnter={() => setHoveredButton(-1)}
                            onMouseLeave={() => setHoveredButton(null)}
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
