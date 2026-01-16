'use client';
import React from 'react';
import { useDashboard } from './useDashboard';
import TeamCard from './TeamCard';
import CreateTeamForm from './CreateTeamForm';

export default function DashboardPage() {
    const { equipes, loading, error, lastUpdated, refresh } = useDashboard();

    if (loading && equipes.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Chargement du Dashboard...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 relative overflow-hidden">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 p-4 sm:p-8">
                {/* Header Section */}
                <header className="mb-8 pb-6 border-b border-slate-800/50">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
                        <div className="flex-1">
                            <h1 className="text-5xl sm:text-6xl font-black mb-3 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
                                Escape Game Dashboard
                            </h1>
                            <p className="text-slate-400 text-lg">Suivi des équipes en temps réel</p>
                        </div>

                        {/* Stats Cards */}
                        <div className="flex gap-4 flex-wrap">
                            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-6 py-3 min-w-[140px]">
                                <div className="text-3xl font-bold text-blue-400">{equipes.length}</div>
                                <div className="text-xs text-slate-400 uppercase tracking-wider">Équipes</div>
                            </div>
                            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl px-6 py-3 min-w-[140px]">
                                <div className="text-3xl font-bold text-purple-400">
                                    {equipes.reduce((acc, e) => acc + e.joueurs.length, 0)}
                                </div>
                                <div className="text-xs text-slate-400 uppercase tracking-wider">Joueurs</div>
                            </div>
                        </div>
                    </div>

                    {/* Status Bar */}
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span>En ligne</span>
                        </div>
                        <div>Dernière màj: {lastUpdated.toLocaleTimeString()}</div>
                    </div>
                </header>

                {/* Create Team Form */}
                <CreateTeamForm onSuccess={refresh} />

                {/* Error Display */}
                {error && (
                    <div className="mb-8 p-4 bg-red-900/30 backdrop-blur-sm border border-red-500/50 rounded-xl text-red-200 flex items-center gap-3 animate-shake">
                        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                {/* Team Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {equipes.map((equipe, index) => (
                        <div
                            key={equipe.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <TeamCard equipe={equipe} onRefresh={refresh} />
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {equipes.length === 0 && !loading && !error && (
                    <div className="text-center py-20">
                        <div className="mb-6">
                            <svg className="w-24 h-24 mx-auto text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <p className="text-slate-500 text-xl font-medium mb-2">Aucune équipe pour le moment</p>
                        <p className="text-slate-600 text-sm">Créez votre première équipe pour commencer l'aventure !</p>
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes gradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 3s ease infinite;
                }
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                    opacity: 0;
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.5s ease-in-out;
                }
            `}</style>
        </div>
    );
}
