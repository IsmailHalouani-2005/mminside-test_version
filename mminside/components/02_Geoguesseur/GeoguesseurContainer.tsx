"use client";

import React, { useState } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';

export default function GeoguesseurContainer() {
    const { simulatedPlayerId, goToNextStep, stepProgress, validatePlayerStep } = useGameState();
    const [code, setCode] = useState("");
    const [error, setError] = useState(false);
    const [showResult, setShowResult] = useState(false);

    // Validation status for current player
    const isCurrentPlayerValidated = stepProgress[simulatedPlayerId];

    // Count how many players have validated
    const validatedCount = Object.keys(stepProgress).length;
    const canMoveToNextStep = validatedCount >= 1; // Testing rule: 1 is enough

    const PLAYER_DATA: Record<string, { img: string, validCode: string, locationName: string, funnyReason: string }> = {
        'p1': {
            img: 'https://placehold.co/600x400/FFCCCC/black?text=Loc+Secretariat\n(Code:+A1)',
            validCode: 'A1',
            locationName: 'Devant le bureau A102',
            funnyReason: "Vous avez été surpris en train de miner du Bitcoin sur les PC de la salle 204 pendant les cours de Design."
        },
        'p2': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Cafeteria\n(Code:+B2)',
            validCode: 'B2',
            locationName: 'Machine à café',
            funnyReason: "Vous avez mangé le sandwich triangle du Directeur dans le frigo des profs. C'était un poulet-curry."
        },
        'p3': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Amphi\n(Code:+C3)',
            validCode: 'C3',
            locationName: 'Estrade Amphi A',
            funnyReason: "Vous avez remplacé l'économiseur d'écran de l'amphi par une boucle de 10h de 'Nyan Cat'."
        },
        'p4': {
            img: 'https://placehold.co/600x400/e0e0e0/black?text=Loc+Biblio\n(Code:+D4)',
            validCode: 'D4',
            locationName: 'Rayon Informatique',
            funnyReason: "Vous avez rendu un devoir de PHP codé entièrement en Comic Sans MS. C'est impardonnable."
        },
    };

    const currentData = PLAYER_DATA[simulatedPlayerId] || PLAYER_DATA['p1'];

    const handleValidateCode = () => {
        if (code.trim().toUpperCase() === currentData.validCode) {
            validatePlayerStep(simulatedPlayerId);
            setCode("");
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    if (showResult) {
        return (
            <DebugWrapper title="02. Verdict du Secrétariat" nextStep="03_TestsDeNolan_Intro">
                <div className="flex flex-col items-center gap-6 w-full max-w-sm px-4 animate-in fade-in zoom-in duration-300">
                    <div className="bg-white p-6 rounded-xl shadow-lg w-full text-center flex flex-col gap-4">
                        <div className="text-4xl">😱</div>
                        <h2 className="text-xl font-bold text-red-600 uppercase">Motif du renvoi</h2>
                        <p className="text-sm font-medium text-gray-800 italic border-l-4 border-red-500 pl-4 py-2 bg-red-50 text-left">
                            "{currentData.funnyReason}"
                        </p>
                        <hr className="my-2 border-gray-200" />
                        <div className="text-sm text-gray-600 text-left">
                            <span className="font-bold text-black">Secrétaire :</span><br />
                            "Je ne peux rien faire pour vous avec un dossier pareil... Si vous voulez contester, allez voir <span className="font-bold text-blue-600">Nolan</span> du BDE. Il parait qu'il a géré des cas désespérés l'année dernière."
                        </div>
                    </div>

                    <button
                        onClick={() => goToNextStep('03_TestsDeNolan_Intro')}
                        className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors animate-pulse"
                    >
                        Aller voir Nolan
                    </button>
                </div>
            </DebugWrapper>
        );
    }

    return (
        <DebugWrapper title="02. Localisation (Géoguesseur)" nextStep="03_TestsDeNolan_Intro">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm px-4">

                {/* Intro Text */}
                <div className="bg-white p-4 rounded-lg shadow-sm w-full">
                    <p className="text-sm text-gray-700">
                        <span className="font-bold">Secrétaire :</span> "J'ai besoin de codes spécifiques pour débloquer votre dossier. J'ai envoyé une localisation différente à chacun de vous. Allez-y et scannez le QR code sur place."
                    </p>
                </div>

                {/* Location Image */}
                <div className="w-full aspect-video bg-gray-100 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden shadow-sm relative">
                    {isCurrentPlayerValidated ? (
                        <div className="absolute inset-0 bg-green-500/10 flex flex-col items-center justify-center backdrop-blur-sm z-10 p-4 text-center">
                            <div className="bg-white rounded-full p-3 shadow-lg mb-2">
                                <span className="text-2xl">✅</span>
                            </div>
                            <p className="font-bold text-green-800">Code récupéré !</p>
                            <p className="text-xs text-green-700">En attente de vos coéquipiers...</p>
                        </div>
                    ) : (
                        <>
                            <img
                                src={currentData.img}
                                alt={`Lieu pour ${simulatedPlayerId}`}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded">
                                {currentData.locationName}
                            </div>
                        </>
                    )}
                </div>

                {/* Input Area */}
                {!isCurrentPlayerValidated && (
                    <div className="w-full flex flex-row gap-2">
                        <input
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            placeholder="Code QR (ex: A1)"
                            className={`flex-1 p-3 rounded-lg border focus:outline-none focus:ring-2 transition-colors ${error
                                ? 'border-red-500 focus:ring-red-500 bg-red-50'
                                : 'border-gray-300 focus:ring-newGreen/50'
                                }`}
                        />
                        <button
                            onClick={handleValidateCode}
                            className="px-6 py-3 bg-gray-800 text-white font-bold rounded-lg shadow-md hover:bg-gray-700 transition-colors"
                        >
                            OK
                        </button>
                    </div>
                )}

                {/* Team Status & Next Step */}
                <div className="w-full border-t border-gray-200 pt-4 flex flex-col gap-3">
                    <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>Codes récupérés par l'équipe :</span>
                        <span className="font-bold bg-gray-100 px-2 py-1 rounded-full">{validatedCount} / 4(Test: 1 suffit)</span>
                    </div>

                    <button
                        onClick={() => setShowResult(true)}
                        disabled={!canMoveToNextStep}
                        className={`w-full py-4 font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2
                            ${canMoveToNextStep
                                ? 'bg-newGreen text-white hover:bg-green-600 hover:scale-105 sticky bottom-4 z-20 animate-in fade-in slide-in-from-bottom-4'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                        `}
                    >
                        {canMoveToNextStep ? "Donner les codes à la secrétaire" : "En attente de codes..."}
                    </button>
                </div>

            </div>
        </DebugWrapper>
    );
}
