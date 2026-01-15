"use client";

import React from 'react';
import {UI_Section} from '@/app/Components/UI_Section';
import {useGameState} from '@/hooks/useGameState';
import {Speaker} from '@/app/data/narrativeData';
import {useTransition} from '@/app/Components/Transition/TransitionProvider';
import {GameStep} from '@/app/data/gameTimeline';

interface NarrativeScreenProps {
    stepData: GameStep;
    nextStepId: string;
    isLastDialogue?: boolean;
}

export default function NarrativeScreen({stepData, nextStepId, isLastDialogue}: NarrativeScreenProps) {
    const {goToNextStep} = useGameState();
    const {navigateWithTransition} = useTransition();

    // Sécurité si les données manquent
    if (!stepData) return null;

    const isScannerAction = stepData.action === 'scanner';

    const handleNext = () => {
        if (isScannerAction) {
            // Redirection vers l'accueil pour scanner
            // Note: Quand l'utilisateur reviendra, il sera toujours sur cette étape.
            // Il faudra gérer le fait que le scan valide l'étape pour passer à la suivante.
            navigateWithTransition('/pages/PageOutils');
            return;
        }

        // On passe simplement à l'ID suivant dans la Timeline
        goToNextStep(nextStepId);
    };

    const handleForceNext = () => {
        goToNextStep(nextStepId);
    };

    const getSpeakerImage = (speaker?: Speaker): string | null => {
        if (!speaker) return null;
        switch (speaker) {
            case 'Secrétaire':
                return '/secretaire.png';
            case 'M. Lestideau':
                return '/lestideau.png';
            case 'Bastien':
                return '/bastien.png';
            case 'Narrateur':
                return '/narrateur.png';
            default:
                return null; // 'none' ou inconnu
        }
    };

    const formatText = (text: string) => {
        const parts = text.split(/(<b>.*?<\/b>)/g);

        return parts.map((part, index) => {
            if (part.startsWith('<b>') && part.endsWith('</b>')) {
                return <span key={index} className="font-bold">{part.slice(3, -4)}</span>;
            }
            return part;
        });
    };


    const speakerImage = getSpeakerImage(stepData.speaker);

    // Déterminer le texte du bouton
    let buttonText = "Suivant";
    if (isScannerAction) {
        buttonText = "Accueil";
    } else if (isLastDialogue) {
        buttonText = "Continuer";
    }

    return (
        <div className="w-full h-full">
            <UI_Section>
                <div className="flex flex-col items-center justify-between h-full gap-12 p-2">

                    <div className="flex flex-col gap-12 w-full items-center">
                        {/* Image du Speaker */}
                        <div className="flex flex-col items-center justify-center w-full gap-4 mt-4">
                            {speakerImage ? (
                                <div
                                    className="w-[120px] h-[120px] rounded-full overflow-hidden shadow-md border-4 border-white bg-gray-100">
                                    <img
                                        src={speakerImage}
                                        alt={stepData.speaker}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="w-[120px] h-[120px]"/>
                            )}
                            <p className="text-title1">{stepData.speaker}</p>
                        </div>

                        {/* Zone de texte */}
                        <div className="flex-1 w-full overflow-y-auto flex items-center p-4">
                            <p className="font-poppins text-[18px] text-start text-gray-800 leading-relaxed w-full italic">
                                {formatText(stepData.text || "")}
                            </p>
                        </div>
                    </div>

                    {/* Bouton Suivant / Action */}
                    <div className="w-full flex flex-col gap-2">
                        <button
                            onClick={handleNext}
                            className={`w-full py-4 text-white rounded-lg font-bold uppercase tracking-wider transition-colors shadow-lg shrink-0 ${
                                isScannerAction
                                    ? 'bg-red-400 text-black hover:opacity-90'
                                    : 'bg-black hover:bg-gray-800'
                            }`}
                        >
                            {buttonText}
                        </button>

                        {/* Bouton Temporaire de Debug pour passer si bloqué */}
                        {isScannerAction && (
                            <button
                                onClick={handleForceNext}
                                className="w-full py-2 text-xs text-gray-500 hover:text-gray-800 underline"
                            >
                                (DEBUG) Passer l'étape sans scanner
                            </button>
                        )}
                    </div>
                </div>
            </UI_Section>
        </div>
    );
}
