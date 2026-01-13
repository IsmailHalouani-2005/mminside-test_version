import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function ImposteurGame() {
    return (
        <DebugWrapper title="03.2 Qui est l'imposteur ?" nextStep="04_Hacking_Absurdia">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full">
                <p className="text-gray-600 font-medium text-center">
                    Parmi ces étudiants, qui ne fait pas partie du BDE ?
                </p>

                <div className="grid grid-cols-2 gap-4 w-full">
                    {[1, 2, 3, 4].map((i) => (
                        <button key={i} className="aspect-square bg-gray-100 rounded-xl border-2 border-transparent hover:border-newGreen hover:bg-green-50 transition-all flex flex-col items-center justify-center gap-2 group shadow-sm">
                            <div className="w-12 h-12 bg-gray-200 rounded-full group-hover:bg-white transition-colors" />
                            <span className="text-sm font-bold text-gray-500 group-hover:text-newGreen">Suspect #{i}</span>
                        </button>
                    ))}
                </div>
            </div>
        </DebugWrapper>
    );
}
