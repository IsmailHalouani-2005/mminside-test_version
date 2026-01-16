import React from 'react';
import { Equipe } from './useDashboard';
import { STEPS } from '@/config/game_steps';
import { useTeamCard } from './useTeamCard';

interface TeamCardProps {
    equipe: Equipe;
    onRefresh?: () => void;
}

export default function TeamCard({ equipe, onRefresh }: TeamCardProps) {
    const {
        newPlayerName,
        setNewPlayerName,
        isAdding,
        msg,
        handleCheckStatus,
        handleValidate,
        handleForceLevel,
        handleAddPlayer,
        handleNextLevel,
        handleBulkValidate,
        isStepValidated,
        getStepCount,
        currentStepInfo,
        progress,
    } = useTeamCard(equipe, onRefresh);

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/20 flex flex-col h-full">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

            {/* Header */}
            <div className="relative p-5 bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-b border-slate-700/50">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                        <h2 className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-1">
                            {equipe.nom}
                        </h2>
                        <div className="flex items-center gap-2 flex-wrap">
                            <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                {equipe.code}
                            </div>
                            <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-700/50 text-slate-300">
                                #{equipe.id}
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-slate-500 mb-1">Niveau</div>
                        <div className="text-lg font-bold text-purple-400">{currentStepInfo?.label || 'N/A'}</div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Progression</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-slate-900/50 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 rounded-full"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                {/* Admin Controls */}
                <div className="space-y-2">
                    <div className="flex gap-2">
                        <select
                            value={equipe.progression.id_lvl}
                            onChange={handleForceLevel}
                            className="flex-1 bg-slate-900/50 text-white text-xs p-2 rounded-lg border border-slate-600/50 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            {STEPS.map(s => <option key={s.id} value={s.id}>{s.id}. {s.label}</option>)}
                        </select>
                        <button
                            onClick={handleCheckStatus}
                            className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border border-yellow-500/30 text-xs px-3 py-2 rounded-lg transition-colors"
                            title="Rafraîchir"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </button>
                    </div>
                    <button
                        onClick={handleNextLevel}
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-900/30"
                    >
                        <span>Niveau Suivant</span>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                    {msg && <div className="text-[10px] text-center text-blue-300 italic">{msg}</div>}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex-grow relative z-10">
                {/* Bulk Actions */}
                <div className="mb-4 pb-4 border-b border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                        <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Validation Rapide
                        </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: getStepCount(equipe.progression.id_lvl) }).map((_, i) => {
                            const stepNum = i + 1;
                            return (
                                <button
                                    key={stepNum}
                                    onClick={() => handleBulkValidate(stepNum)}
                                    className="bg-gradient-to-r from-blue-600/30 to-purple-600/30 hover:from-blue-600/50 hover:to-purple-600/50 text-blue-200 border border-blue-500/30 text-xs px-3 py-1.5 rounded-lg transition-all hover:scale-105 active:scale-95 font-medium"
                                >
                                    Step {stepNum}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Players List */}
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Membres ({equipe.joueurs.length})
                </h3>

                <ul className="space-y-1.5 mb-4">
                    {equipe.joueurs.length > 0 ? (
                        equipe.joueurs.map((joueur, index) => (
                            <li
                                key={joueur.id}
                                className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg transition-all hover:scale-[1.01] ${joueur.is_gm
                                    ? 'bg-purple-500/10 border border-purple-500/30'
                                    : 'bg-slate-700/30 border border-slate-600/30'
                                    }`}
                            >
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <span className={`font-medium text-sm truncate ${joueur.is_gm ? 'text-purple-200' : 'text-slate-200'}`}>
                                        {joueur.nom}
                                    </span>
                                    {joueur.is_gm && (
                                        <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-200 border border-purple-500/50">
                                            GM
                                        </span>
                                    )}
                                </div>

                                {/* Validation Matrix */}
                                <div className="flex gap-1">
                                    {Array.from({ length: getStepCount(equipe.progression.id_lvl) }).map((_, i) => {
                                        const stepNum = i + 1;
                                        const done = isStepValidated(joueur.id, stepNum);

                                        if (done) {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-5 h-5 flex items-center justify-center rounded bg-green-500/20 text-green-400 border border-green-500/50"
                                                    title={`Step ${stepNum} Validé`}
                                                >
                                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            );
                                        }

                                        return (
                                            <button
                                                key={i}
                                                onClick={() => handleValidate(joueur.id, equipe.progression.id_lvl, stepNum)}
                                                className="w-5 h-5 flex items-center justify-center rounded text-[9px] font-bold border bg-slate-800/50 text-slate-400 border-slate-600/50 hover:bg-slate-700 hover:text-white hover:border-slate-500 transition-all hover:scale-110 active:scale-95"
                                                title={`Valider Step ${stepNum}`}
                                            >
                                                {stepNum}
                                            </button>
                                        )
                                    })}
                                </div>
                            </li>
                        ))
                    ) : (
                        <li className="text-sm text-slate-500 italic py-4 text-center bg-slate-800/30 rounded-lg">
                            Aucun joueur
                        </li>
                    )}
                </ul>

                {/* Add Player Form */}
                <form onSubmit={handleAddPlayer} className="flex gap-2 pt-3 border-t border-slate-700/50">
                    <input
                        type="text"
                        value={newPlayerName}
                        onChange={(e) => setNewPlayerName(e.target.value)}
                        placeholder="Nouveau joueur..."
                        className="flex-1 bg-slate-900/50 border border-slate-600/50 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                    <button
                        type="submit"
                        disabled={isAdding || !newPlayerName.trim()}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 shadow-lg shadow-blue-900/30"
                    >
                        {isAdding ? '+' : 'Ajouter'}
                    </button>
                </form>
            </div>
        </div>
    );
}
