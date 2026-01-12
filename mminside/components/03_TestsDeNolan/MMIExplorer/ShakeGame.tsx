import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function ShakeGame() {
    return (
        <DebugWrapper title="03.1 MMI Explorer" nextStep="03_TestsDeNolan_Imposteur">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full justify-center">
                <div className="relative">
                    <div className="text-8xl animate-pulse">📱</div>
                    <div className="absolute -top-4 -right-4 text-4xl animate-bounce">👋</div>
                </div>

                <h3 className="text-xl font-bold text-gray-800">Secouez votre téléphone !</h3>
                <p className="text-sm text-gray-500 text-center">
                    Remplissez la jauge d'énergie pour explorer la zone.
                </p>

                {/* Fake Progress Bar */}
                <div className="w-full h-8 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                    <div className="h-full bg-newGreen w-[45%] transition-all duration-300" />
                </div>
            </div>
        </DebugWrapper>
    );
}
