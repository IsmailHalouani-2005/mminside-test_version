"use client";

import React, { useState, useEffect } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';
import { Button } from '@/components/shared/Button';

// Question Data - Niveau Difficile / Expert MMI
const QUESTIONS = [
    {
        id: 1,
        domain: "INTÉGRATION",
        question: "Laquelle de ces balises HTML5 n'existe PAS dans le standard ?",
        options: [
            { id: 'A', text: '<ruby>' },
            { id: 'B', text: '<container>', isImpostor: true },
            { id: 'C', text: '<bdi>' }
        ],
        anecdote: "Piégé ! <container> est souvent une classe (Bootstrap/Tailwind), mais la balise n'existe pas. <ruby> sert aux annotations asiatiques."
    },
    {
        id: 2,
        domain: "DÉVELOPPEMENT JS",
        question: "En JavaScript, quel type de donnée primitif n'existe PAS ?",
        options: [
            { id: 'A', text: 'bigint' },
            { id: 'B', text: 'symbol' },
            { id: 'C', text: 'float', isImpostor: true }
        ],
        anecdote: "En JS, tout est 'number'. Il n'y a pas de distinction int/float native comme en C ou Java !"
    },
    {
        id: 3,
        domain: "UX / DESIGN",
        question: "Lequel de ces principes UX est une pure invention ?",
        options: [
            { id: 'A', text: 'La Loi de Hick' },
            { id: 'B', text: 'Le Théorème de Comic Sans', isImpostor: true },
            { id: 'C', text: 'L\'Effet Von Restorff' }
        ],
        anecdote: "La loi de Hick (temps de décision) et Von Restorff (isolation) existent. Le théorème Comic Sans, c'est juste du mauvais goût."
    },
    {
        id: 4,
        domain: "AUDIOVISUEL",
        question: "Dans le vocabulaire du cadrage, quel plan n'existe pas ?",
        options: [
            { id: 'A', text: 'Le Plan Italien' },
            { id: 'B', text: 'Le Plan Allemand', isImpostor: true },
            { id: 'C', text: 'Le Plan Américain' }
        ],
        anecdote: "Le plan Italien coupe aux genoux, l'Américain aux cuisses (pour les colts). L'Allemand n'existe pas au cinéma !"
    },
    {
        id: 5,
        domain: "CULTURE WEB",
        question: "Quelle erreur HTTP est une pure fiction ?",
        options: [
            { id: 'A', text: '418 I\'m a teapot' },
            { id: 'B', text: '451 Unavailable For Legal Reasons' },
            { id: 'C', text: '707 Server Tired', isImpostor: true }
        ],
        anecdote: "L'erreur 418 existe vraiment (Poisson d'avril 1998) ! La 707 n'existe pas, même si les serveurs fatiguent parfois."
    }
];

export default function ImposteurGame() {
    const { nextStep } = useGameState();
    const [currentStep, setCurrentStep] = useState(0);
    const [score, setScore] = useState(0);
    const [showError, setShowError] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [gameFinished, setGameFinished] = useState(false);
    const [nolanText, setNolanText] = useState("Initialisation du niveau EXPERT...");

    const currentQuestion = QUESTIONS[currentStep];

    const handleChoice = (option: { isImpostor?: boolean }) => {
        if (option.isImpostor) {
            // Success
            setScore(prev => prev + 100);
            setShowSuccess(true);
            setNolanText(currentQuestion.anecdote || "Bien vu !");
            
            setTimeout(() => {
                setShowSuccess(false);
                if (currentStep < QUESTIONS.length - 1) {
                    setCurrentStep(prev => prev + 1);
                    setNolanText("Pas mal. La suivante est plus dure.");
                } else {
                    setGameFinished(true);
                }
            }, 3500); // Temps un peu plus long pour lire les anecdotes techniques
        } else {
            // Fail
            setShowError(true);
            setNolanText("IMPOSTEUR ! C'est une vraie notion MMI ! Tu bluffes !");
            setTimeout(() => {
                setShowError(false);
                setCurrentStep(0); // Reset to start
                setScore(0);
                setNolanText("On recommence tout. Prouve que tu mérites ta place.");
            }, 2000);
        }
    };

    if (gameFinished) {
        return (
            <DebugWrapper title="03.2 Résultat Interrogatoire" nextStep="03_TestsDeNolan_Poids">
                <div className="flex flex-col items-center justify-center gap-6 h-full text-center animate-in fade-in zoom-in">
                    <div className="bg-white text-gray-900 p-8 rounded-custom border-2 border-newGreen shadow-custom max-w-sm w-full font-[family-name:var(--font-geist-mono)]">
                        <div className="text-4xl mb-4">🎓</div>
                        <h2 className="text-2xl font-bold text-newGreen mb-2">EXPERTISE VALIDÉE</h2>
                        <p className="text-gray-600 mb-6 font-sans">"Impressionnant. Tu connais les détails techniques que seuls les vrais MMI maîtrisent."</p>

                        <div className="text-xs text-gray-500 mb-6">
                            Score final: {score} PTS
                        </div>

                        <Button
                            onClick={() => nextStep()}
                            className="w-full bg-newGreen hover:bg-[#5aa350] text-white font-bold"
                        >
                            Suite du test
                        </Button>
                    </div>
                </div>
            </DebugWrapper>
        );
    }

    return (
        <DebugWrapper title="03.2 Qui est l'imposteur ?" nextStep="03_TestsDeNolan_Poids">
            <div className={`
                flex flex-col items-center justify-center min-h-[480px] w-full max-w-lg p-6
                bg-white text-gray-900 font-[family-name:var(--font-geist-mono)] rounded-custom border-2 transition-colors duration-500
                ${showError ? 'border-newRed bg-red-50' : showSuccess ? 'border-newGreen bg-green-50' : 'border-gray-200'}
                shadow-custom
            `}>

                {/* Header */}
                <div className="w-full flex justify-between text-gray-500 font-bold text-sm mb-6 border-b border-gray-200 pb-2">
                    <span>QUESTION : {currentStep + 1} / {QUESTIONS.length}</span>
                    <span>GAINS : {score} PTS</span>
                </div>

                {/* Nolan Text / Feedback */}
                <div className="w-full text-center min-h-[100px] mb-6 px-4 flex items-center justify-center">
                    {showError ? (
                        <span className="text-newRed font-bold animate-pulse text-lg">⚠️ {nolanText}</span>
                    ) : showSuccess ? (
                        <span className="text-newGreen font-bold animate-bounce text-sm md:text-base">{nolanText}</span>
                    ) : (
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Thème : {currentQuestion.domain}</span>
                            <span className="text-gray-800 font-sans text-lg italic">"{currentQuestion.question}"</span>
                        </div>
                    )}
                </div>

                {/* Options List */}
                <div className="w-full flex flex-col gap-3">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => handleChoice(option)}
                            disabled={showError || showSuccess}
                            className={`
                                w-full text-left p-4 rounded-xl border-l-4 transition-all shadow-sm relative overflow-hidden group
                                ${showError || showSuccess
                                    ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-50 border-gray-300 hover:border-newGreen hover:bg-green-50 active:scale-[0.98] text-gray-800'
                                }
                            `}
                        >
                            <span className={`font-bold mr-3 ${showError || showSuccess ? 'text-gray-400' : 'text-newGreen'}`}>
                                [{option.id}]
                            </span>
                            {option.text}
                            
                            {/* Hover effect hint */}
                            {!showError && !showSuccess && (
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-xs text-gray-400 transition-opacity">
                                    Est-ce l'imposteur ?
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Footer/Hint */}
                <div className="mt-6 text-[10px] text-gray-400 text-center font-sans">
                    ⚠️ ATTENTION : Une erreur réinitialise le test.
                </div>

            </div>
        </DebugWrapper>
    );
}
