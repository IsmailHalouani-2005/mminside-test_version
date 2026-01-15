import React, { useState } from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';
import { useGameState } from '@/hooks/useGameState';

export default function RebusContainer() {
    const { simulatedPlayerId, nextStep } = useGameState();
    const [answer, setAnswer] = useState("");
    const [error, setError] = useState(false);

    const PLAYER_IMAGES: Record<string, string> = {
        'p1': 'https://placehold.co/600x400/FFCCCC/black?text=REBUS+JOUEUR+1\n(Chef)',
        'p2': 'https://placehold.co/600x400/e0e0e0/black?text=REBUS+JOUEUR+2',
        'p3': 'https://placehold.co/600x400/e0e0e0/black?text=REBUS+JOUEUR+3',
        'p4': 'https://placehold.co/600x400/e0e0e0/black?text=REBUS+JOUEUR+4',
    };

    const currentImage = PLAYER_IMAGES[simulatedPlayerId] || PLAYER_IMAGES['p1'];

    const handleValidate = () => {
        const normalizedAnswer = answer.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (normalizedAnswer === "secretariat") {
            nextStep(); // Utilise la transition automatique vers l'étape suivante de la timeline
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <DebugWrapper title="01. Rébus du Secrétariat" nextStep="02_Geoguesseur">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm">

                {/* Dynamic Image based on Simulated Player */}
                <div className="w-full aspect-video bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden shadow-sm relative group">
                    <img
                        src={currentImage}
                        alt={`Rébus pour ${simulatedPlayerId}`}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm">
                        Vue: {simulatedPlayerId}
                    </div>
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700">Votre réponse</label>
                    <input
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Entrez la solution..."
                        className={`w-full p-3 rounded-lg border focus:outline-none focus:ring-2 transition-colors ${error
                                ? 'border-red-500 focus:ring-red-500 bg-red-50 text-red-900'
                                : 'border-gray-300 focus:ring-newGreen/50'
                            }`}
                    />
                    {error && (
                        <p className="text-xs text-red-500 font-medium">Ce n'est pas la bonne réponse.</p>
                    )}
                </div>

                <button
                    onClick={handleValidate}
                    className="w-full py-3 bg-newGreen text-white font-bold rounded-lg shadow-md hover:bg-green-600 transition-colors"
                >
                    Valider
                </button>
            </div>
        </DebugWrapper>
    );
}
