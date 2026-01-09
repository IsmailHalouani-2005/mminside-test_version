"use client";

import Link from 'next/link';
import { Button } from '@/components/shared/Button';

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-black text-white p-6 flex flex-col justify-center items-center font-sans">
            <h1 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Escape Game MMI
            </h1>

            <div className="w-full max-w-sm space-y-6 bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h2 className="text-xl font-semibold mb-4">Initialisation</h2>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <span>📷 Caméra</span>
                        <span className="text-yellow-400 text-sm">À vérifier</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <span>📍 GPS</span>
                        <span className="text-yellow-400 text-sm">À vérifier</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <span>👋 Mouvement</span>
                        <span className="text-red-400 text-sm">Requis</span>
                    </div>
                </div>

                <p className="text-sm text-gray-400 text-center">
                    Nous avons besoin de ces accès pour les énigmes.
                </p>

                <Link href="/jeu" className="block w-full">
                    <Button className="w-full">
                        Lancer l'expérience
                    </Button>
                </Link>
            </div>
        </div>
    );
}
