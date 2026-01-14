"use client";

import React, { useState } from 'react';
import { UI_Section } from '@/app/Components/UI_Section';
import { useGameState } from '@/hooks/useGameState';
import { StepId } from '@/types/game';
import { NARRATIVE_DATA, Speaker } from '@/app/data/narrativeData';

interface NarrativeScreenProps {
    narrativeKey: string;
    nextStep: StepId;
}

export default function NarrativeScreen({ narrativeKey, nextStep }: NarrativeScreenProps) {
    const { goToNextStep } = useGameState();
    const [currentIndex, setCurrentIndex] = useState(0);

    const sequence = NARRATIVE_DATA[narrativeKey];

    if (!sequence || sequence.length === 0) {
        return (
            <UI_Section>
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <p className="text-red-500 font-bold">Erreur : Narration introuvable ({narrativeKey})</p>
                    <button
                        onClick={() => goToNextStep(nextStep)}
                        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        Suivant
                    </button>
                </div>
            </UI_Section>
        );
    }

    const currentSegment = sequence[currentIndex];
    const isLast = currentIndex === sequence.length - 1;

    const handleNext = () => {
        if (isLast) {
            goToNextStep(nextStep);
        } else {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const getSpeakerColor = (speaker: Speaker) => {
        switch (speaker) {
            case 'Secrétaire': return 'bg-pink-200 text-pink-800';
            case 'M. Lestideau': return 'bg-blue-200 text-blue-800';
            case 'Bastien': return 'bg-green-200 text-green-800';
            case 'Narrateur': return 'bg-gray-200 text-gray-800';
            default: return 'bg-gray-100 text-gray-500';
        }
    };

    return (
        <div className="w-full h-full">
            <UI_Section>
                <div className="flex flex-col items-center justify-center h-full gap-8 text-center p-2">
                    
                    <div className={`w-[100px] h-[100px] rounded-full flex items-center justify-center shadow-md shrink-0 ${getSpeakerColor(currentSegment.speaker)}`}>
                        <span className="text-xs font-bold px-2">
                            {currentSegment.speaker !== 'none' ? currentSegment.speaker : ''}
                        </span>
                    </div>

                    <div className="flex-1 flex items-center justify-center overflow-y-auto">
                        <p className="text-lg font-medium text-gray-800 leading-relaxed">
                            {currentSegment.text}
                        </p>
                    </div>

                    <button
                        onClick={handleNext}
                        className="w-full py-4 bg-black text-white rounded-lg font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors shadow-lg"
                    >
                        {isLast ? "Commencer la mission" : "Suivant"}
                    </button>
                </div>
            </UI_Section>
        </div>
    );
}