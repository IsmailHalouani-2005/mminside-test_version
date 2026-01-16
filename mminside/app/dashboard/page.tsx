'use client';
import React from 'react';
import { useDashboard } from './useDashboard';
import TeamCard from './TeamCard';
import CreateTeamForm from './CreateTeamForm';

export default function DashboardPage() {
    const { equipes, loading, error, lastUpdated, refresh } = useDashboard();

    if (loading && equipes.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
                <div className="text-2xl animate-pulse">Chargement du Dashboard...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
            <header className="mb-8 flex justify-between items-end border-b border-slate-800 pb-4">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Escape Game Dashboard
                    </h1>
                    <p className="text-slate-400 mt-2">Suivi des équipes en temps réel</p>
                </div>
                <div className="text-xs text-slate-500 text-right">
                    <p>Dernière màj: {lastUpdated.toLocaleTimeString()}</p>
                    <p className="mt-1">Status: <span className="text-green-400">● En ligne</span></p>
                </div>
            </header>

            <CreateTeamForm onSuccess={refresh} />

            {error && (
                <div className="mb-8 p-4 bg-red-900/50 border border-red-500/50 rounded-lg text-red-200">
                    ⚠️ {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {equipes.map((equipe) => (
                    <TeamCard key={equipe.id} equipe={equipe} onRefresh={refresh} />
                ))}
            </div>

            {equipes.length === 0 && !loading && !error && (
                <div className="text-center py-20">
                    <p className="text-slate-500 text-xl">Aucune équipe connectée pour le moment.</p>
                </div>
            )}
        </div>
    );
}
