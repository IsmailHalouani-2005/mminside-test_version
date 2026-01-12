import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function MazeGame() {
    return (
        <DebugWrapper title="04.1 Absurdia Protocol" nextStep="04_Hacking_JacquotsBots">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full">
                <p className="text-sm text-gray-500 text-center">
                    Guidez le flux de données à travers le pare-feu du secrétariat.
                </p>

                {/* Fake Maze */}
                <div className="w-full aspect-square bg-gray-900 rounded-lg p-4 grid grid-cols-5 grid-rows-5 gap-1 shadow-inner relative overflow-hidden">
                    {/* Grid Cells */}
                    {Array.from({ length: 25 }).map((_, i) => (
                        <div key={i} className={`rounded-sm ${(i === 0 || i === 6 || i === 12 || i === 18 || i === 24) ? 'bg-newGreen animate-pulse shadow-[0_0_10px_var(--color-newGreen)]' : 'bg-gray-800'}`} />
                    ))}

                    {/* Glitch Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-newGreen/10 to-transparent opacity-20 pointer-events-none animate-pulse" />
                </div>

                <div className="flex gap-4 w-full justify-center">
                    <button className="w-12 h-12 bg-gray-200 rounded-full shadow active:bg-gray-300">⬅️</button>
                    <div className="flex flex-col gap-2">
                        <button className="w-12 h-12 bg-gray-200 rounded-full shadow active:bg-gray-300">⬆️</button>
                        <button className="w-12 h-12 bg-gray-200 rounded-full shadow active:bg-gray-300">⬇️</button>
                    </div>
                    <button className="w-12 h-12 bg-gray-200 rounded-full shadow active:bg-gray-300">➡️</button>
                </div>
            </div>
        </DebugWrapper>
    );
}
