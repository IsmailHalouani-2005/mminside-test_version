import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function RebusContainer() {
    return (
        <DebugWrapper title="01. Rébus du Secrétariat" nextStep="02_Geoguesseur">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                <div className="w-full aspect-video bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                    <p className="text-gray-400 italic">Image du Rébus ici</p>
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700">Votre réponse</label>
                    <input
                        type="text"
                        placeholder="Entrez la solution..."
                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-newGreen/50"
                    />
                </div>

                <button className="w-full py-3 bg-newGreen text-white font-bold rounded-lg shadow-md hover:bg-green-600 transition-colors">
                    Valider
                </button>
            </div>
        </DebugWrapper>
    );
}
