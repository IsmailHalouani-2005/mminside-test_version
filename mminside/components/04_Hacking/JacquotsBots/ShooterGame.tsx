import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function ShooterGame() {
    return (
        <DebugWrapper title="04.2 Jacquots Bots" nextStep="05_PireDateLestideau">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full">
                <p className="text-sm text-gray-500 text-center">
                    Détruisez les bots de sécurité avant d'être repéré !
                </p>

                <div className="w-full flex-1 min-h-[150px] bg-black rounded-lg relative overflow-hidden flex items-center justify-center border-2 border-red-900 shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                    {/* Crosshair */}
                    <div className="absolute inset-0 flex items-center justify-center text-red-500 opacity-50 pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full p-8">
                            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" />
                            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="1" />
                            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1" />
                        </svg>
                    </div>

                    {/* Bot Target */}
                    <div className="text-4xl animate-bounce cursor-pointer hover:scale-110 transition-transform">
                        🤖
                    </div>
                </div>

                <button className="w-24 h-24 bg-red-600 rounded-full border-4 border-red-800 shadow-xl flex items-center justify-center active:scale-95 active:bg-red-700 transition-all">
                    <span className="text-white font-black text-xl">TIRER</span>
                </button>
            </div>
        </DebugWrapper>
    );
}
