"use client";

import React, { useState, useEffect } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';
import { Button } from '@/components/shared/Button';

// Question Data
const QUESTIONS = [
    {
        id: 1,
        domain: "HTML",
        question: "Laquelle de ces balises n'existe PAS ?",
        options: [
            { id: 'A', text: '<section>' },
            { id: 'B', text: '<box-shadow>', isImpostor: true },
            { id: 'C', text: '<nav>' }
        ]
    },
    {
        id: 2,
        domain: "CSS",
        question: "Quelle propriété CSS est fausse ?",
        options: [
            { id: 'A', text: 'color: blue' },
            { id: 'B', text: 'flex-direction: middle', isImpostor: true },
            { id: 'C', text: 'margin: 0' }
        ]
    },
    {
        id: 3,
        domain: "CULTURE MMI",
        question: "Lequel n'est PAS un logiciel Adobe ?",
        options: [
            { id: 'A', text: 'Photoshop' },
            { id: 'B', text: 'Figma', isImpostor: true },
            { id: 'C', text: 'Illustrator' }
        ]
    },
];

export default function ImposteurGame() {
    const { goToNextStep } = useGameState();
    const [currentStep, setCurrentStep] = useState(0);
    const [score, setScore] = useState(0);
    const [showError, setShowError] = useState(false);
    const [gameFinished, setGameFinished] = useState(false);
    const [nolanText, setNolanText] = useState("Initialisation de l'interrogatoire...");

    const currentQuestion = QUESTIONS[currentStep];

    const handleChoice = (option: { isImpostor?: boolean }) => {
        if (option.isImpostor) {
            // Success
            setScore(prev => prev + 100);
            if (currentStep < QUESTIONS.length - 1) {
                setCurrentStep(prev => prev + 1);
                setNolanText("Bien. Suivant.");
            } else {
                setGameFinished(true);
            }
        } else {
            // Fail
            setShowError(true);
            setNolanText("IMPOSTEUR ! Ce n'est pas un intrus, c'est valide ! On recommence.");
            setTimeout(() => {
                setShowError(false);
                setCurrentStep(0); // Reset to start
                setScore(0);
                setNolanText("Reprenons depuis le début.");
            }, 2000);
        }
    };

    if (gameFinished) {
        return (
            <DebugWrapper title="03.2 Résultat Interrogatoire" nextStep="03_TestsDeNolan_Poids">
                <div className="flex flex-col items-center justify-center gap-6 h-full text-center animate-in fade-in zoom-in">
                    <div className="bg-white text-gray-900 p-8 rounded-custom border-2 border-newGreen shadow-custom max-w-sm w-full font-[family-name:var(--font-geist-mono)]">
                        <div className="text-4xl mb-4">🔓</div>
                        <h2 className="text-2xl font-bold text-newGreen mb-2">ACCÈS ACCORDÉ</h2>
                        <p className="text-gray-600 mb-6 font-sans">"Pas mal. Vous savez au moins reconnaître un imposteur."</p>

                        <div className="text-xs text-gray-500 mb-6">
                            Score final: {score} PTS
                        </div>

                        <Button
                            onClick={() => goToNextStep('03_TestsDeNolan_Poids')}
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
                flex flex-col items-center justify-center min-h-[400px] w-full max-w-lg p-6
                bg-white text-gray-900 font-[family-name:var(--font-geist-mono)] rounded-custom border-2 transition-colors duration-500
                ${showError ? 'border-newRed bg-red-50' : 'border-gray-200'}
                shadow-custom
            `}>

                {/* Header */}
                <div className="w-full flex justify-between text-gray-500 font-bold text-sm mb-6 border-b border-gray-200 pb-2">
                    <span>QUESTION : {currentStep + 1} / {QUESTIONS.length}</span>
                    <span>GAINS : {score} PTS</span>
                </div>

                {/* Nolan Text */}
                <div className="w-full text-center italic text-gray-600 min-h-[60px] mb-6 px-4 font-sans">
                    {showError
                        ? <span className="text-newRed font-bold animate-pulse">⚠️ {nolanText}</span>
                        : <span className="animate-in fade-in">{`[${currentQuestion.domain}] Nolan : "${currentQuestion.question}"`}</span>
                    }
                </div>

                {/* Options List */}
                <div className="w-full flex flex-col gap-3">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => handleChoice(option)}
                            disabled={showError}
                            className={`
                                w-full text-left p-4 rounded-xl border-l-4 transition-all hover:translate-x-1 shadow-sm
                                ${showError
                                    ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-50 border-gray-300 hover:border-newGreen hover:bg-green-50 active:scale-[0.98] text-gray-800'
                                }
                            `}
                        >
                            <span className={`font-bold mr-3 ${showError ? 'text-gray-400' : 'text-newGreen'}`}>
                                [{option.id}]
                            </span>
                            {option.text}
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
