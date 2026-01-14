"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UI_Section } from '@/app/Components/UI_Section';
import { useGameState } from '@/hooks/useGameState';
import { StepId } from '@/types/game';
import { NARRATIVE_DATA, Speaker } from '@/app/data/narrativeData';

interface NarrativeScreenProps {
    narrativeKey: string;
    nextStep?: StepId;
    onComplete?: () => void;
}

export default function NarrativeScreen({ narrativeKey, nextStep, onComplete }: NarrativeScreenProps) {
    const { goToNextStep } = useGameState();
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const sequence = NARRATIVE_DATA[narrativeKey];

    if (!sequence || sequence.length === 0) {
        return (
            <UI_Section>
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <p className="text-red-500 font-bold">Erreur : Narration introuvable ({narrativeKey})</p>
                    <button
                        onClick={() => {
                            if (onComplete) onComplete();
                            else if (nextStep) goToNextStep(nextStep);
                        }}
                        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        Passer
                    </button>
                </div>
            </UI_Section>
        );
    }

    const currentSegment = sequence[currentIndex];
    const isLast = currentIndex === sequence.length - 1;
    const isScannerAction = currentSegment.action === 'scanner';

    const handleNext = () => {
        if (isScannerAction) {
            // Redirection vers l'accueil pour scanner
            router.push('/pages/PageOutils');
            return;
        }

        if (isLast) {
            if (onComplete) {
                onComplete();
            } else if (nextStep) {
                goToNextStep(nextStep);
            }
        } else {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const getSpeakerImage = (speaker: Speaker): string | null => {
        switch (speaker) {
            case 'Secrétaire': return '/secretaire.png';
            case 'M. Lestideau': return '/lestideau.png';
            case 'Bastien': return '/bastien.png';
            case 'Narrateur': return '/narrateur.png';
            default: return null; // 'none' ou inconnu
        }
    };

    const speakerImage = getSpeakerImage(currentSegment.speaker);

    return (
        <div className="w-full h-full">
            <UI_Section>
                <div className="flex flex-col items-center justify-between h-full gap-12 p-2">
                    
                    {/* Image du Speaker */}
                    <div className="shrink-0 flex flex-col items-center justify-center w-full gap-4 mt-4">
                        {speakerImage ? (
                            <div className="w-[120px] h-[120px] rounded-full overflow-hidden shadow-md border-4 border-white bg-gray-100">
                                <img 
                                    src={speakerImage} 
                                    alt={currentSegment.speaker} 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ) : (
                            <div className="w-[120px] h-[120px]" />
                        )}
                        <p className="text-title1">{currentSegment.speaker}</p>
                    </div>

                    {/* Zone de texte */}
                    <div className="flex-1 w-full overflow-y-auto flex items-center p-4">
                        <p className="font-poppins text-[18px] text-start text-gray-800 leading-relaxed w-full italic">
                            {currentSegment.text}
                        </p>
                    </div>

                    {/* Bouton Suivant / Action */}
                    <button
                        onClick={handleNext}
                        className={`w-full py-4 text-white rounded-lg font-bold uppercase tracking-wider transition-colors shadow-lg shrink-0 ${
                            isScannerAction 
                                ? 'bg-red-400 text-black hover:opacity-90' 
                                : 'bg-black hover:bg-gray-800'
                        }`}
                    >
                        {isScannerAction ? "Accueil" : (isLast ? "Continuer" : "Suivant")}
                    </button>
                </div>
            </UI_Section>
        </div>
    );
}
