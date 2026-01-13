"use client";

import React, { useState } from 'react';
import { useGameState } from '@/hooks/useGameState';

type SimulatedPlayer = {
    id: string;
    name: string;
    isLeader?: boolean;
};

const PLAYERS: SimulatedPlayer[] = [
    { id: 'p1', name: 'Alice', isLeader: true },
    { id: 'p2', name: 'Bob' },
    { id: 'p3', name: 'Charlie' },
    { id: 'p4', name: 'David' },
];

export default function SimulationMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const { simulatedPlayerId, setSimulatedPlayerId } = useGameState();

    const activePlayer = PLAYERS.find(p => p.id === simulatedPlayerId);

    return (
        <div className="fixed top-4 left-4 z-[100] flex flex-col gap-2 font-poppins text-black">
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 rounded-full bg-white pl-3 pr-4 py-2 shadow-custom hover:bg-gray-50 transition-colors"
            >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-main text-white font-bold">
                    {activePlayer?.name.charAt(0)}
                </div>
                <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] text-placeholder_color uppercase tracking-wider">Simu</span>
                    <span className="text-sm font-bold">{activePlayer?.name}</span>
                </div>
                {isOpen ? (
                    <span className="text-xs text-gray-400">▲</span>
                ) : (
                    <span className="text-xs text-gray-400">▼</span>
                )}
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="flex flex-col gap-1 rounded-custom bg-white p-2 shadow-custom w-48 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-2 py-1 text-[10px] font-semibold text-placeholder_color uppercase">
                        Choisir un joueur
                    </div>
                    {PLAYERS.map((player) => (
                        <button
                            key={player.id}
                            onClick={() => {
                                setSimulatedPlayerId(player.id);
                                setIsOpen(false);
                            }}
                            className={`
                                flex items-center justify-between w-full px-3 py-2 rounded-[15px] text-left text-xs transition-colors
                                ${simulatedPlayerId === player.id
                                    ? 'bg-main text-black font-bold'
                                    : 'hover:bg-input_bg text-gray-600'}
                            `}
                        >
                            <span className="flex items-center gap-2">
                                {player.name}
                                {player.isLeader && (
                                    <span className="text-[10px]" title="Chef d'équipe">👑</span>
                                )}
                            </span>
                            {simulatedPlayerId === player.id && (
                                <span className="h-2 w-2 rounded-full bg-black/20" />
                            )}
                        </button>
                    ))}

                    <div className="mt-2 text-center text-[10px] text-gray-300 italic">
                        Simulation Mode
                    </div>
                </div>
            )}
        </div>
    );
}
