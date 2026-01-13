import React from 'react';
import { DebugWrapper } from '@/components/shared/DebugWrapper';

export default function GeoguesseurContainer() {
    return (
        <DebugWrapper title="02. Localisation" nextStep="03_TestsDeNolan_Intro">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm h-full">
                <div className="w-full flex-1 min-h-[200px] bg-blue-100 rounded-lg flex flex-col items-center justify-center border-2 border-blue-200 relative overflow-hidden group">
                    {/* Fake Map Background */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-300 via-blue-100 to-transparent" />
                    <p className="z-10 text-blue-500 font-bold mb-2">Carte Interactive</p>
                    <p className="z-10 text-xs text-blue-400">En attente de scan...</p>
                </div>

                <div className="w-full text-center">
                    <p className="text-sm text-gray-600 mb-4">
                        Trouvez le QR Code caché dans la salle pour révéler votre position.
                    </p>
                    <button className="w-full py-4 bg-black text-white rounded-xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform">
                        <span>📷</span>
                        <span className="font-bold">Scanner le QR Code</span>
                    </button>
                </div>
            </div>
        </DebugWrapper>
    );
}
