"use client";

import '@/app/globals.css'
import { TempsRestant } from "@/app/Components/TempsRestant";
import { UI_Section } from "@/app/Components/UI_Section";
import { SimpleNav } from "@/app/Components/Layouts/Navbar";
import { GameProvider } from "@/hooks/useGameState";
import GameOrchestrator from "@/app/Components/GameOrchestrator";

function PageMissionContent() {
    return (
        <div className="flex h-screen w-screen flex-col bg-gray-100 px-6 py-4 shadow-custom overflow-hidden">
            
            <div className="flex flex-col gap-3 shrink-0 mb-2">
                <header className="flex flex-row justify-between items-center">
                    <h1 className="text-title1">MMInside</h1>
                </header>
                <TempsRestant />
                <h2 className="text-lg font-bold">
                    Mission en cours
                </h2>
            </div>

            <div className="flex-1 min-h-0 w-full relative">
                <UI_Section>
                    <div className="w-full h-full flex flex-col overflow-y-auto scrollbar-hide">
                        <GameOrchestrator />
                    </div>
                </UI_Section>
            </div>

            <div className="mt-auto pt-4 shrink-0">
                <SimpleNav />
            </div>
        </div>
    );
}

export default function PageMission() {
    return (
        <GameProvider>
            <PageMissionContent />
        </GameProvider>
    );
}
