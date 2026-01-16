import React, { useState } from 'react';
import { Equipe } from './useDashboard';
import { STEPS } from '@/config/game_steps';
import { validateStep, saveTeamProgress, getTeamScores, addNewJoueurEquipe, checkTeamLevelCompletion } from '@/services/api';

interface TeamCardProps {
    equipe: Equipe;
    onRefresh?: () => void;
}

// Configuration des sous-steps pour la matrice
const getStepCount = (stepId: number) => {
    switch (stepId) {
        case 1: return 1; // Rebus
        case 2: return 2; // Geoguesseur
        case 3: return 3; // MMI Explorer
        case 4: return 3; // Photo
        case 5: return 1; // Poids
        case 6: return 3; // Hacking
        case 7: return 3; // Pire Date
        default: return 1;
    }
};


export default function TeamCard({ equipe, onRefresh }: TeamCardProps) {
    const [newPlayerName, setNewPlayerName] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const [scores, setScores] = useState<any[]>([]);
    const [msg, setMsg] = useState<string>("");

    // Charger les scores pour la vérification
    const handleCheckStatus = async () => {
        try {
            setMsg("Chargement scores...");
            const data = await getTeamScores(equipe.id, equipe.progression.id_lvl);
            setScores(data); // data = [{ id_j, step, score }, ...]

            // Analyse sommaire
            const NbJoueurs = equipe.joueurs.length;
            const NbValidations = data.length;
            const stepCount = getStepCount(equipe.progression.id_lvl);
            const TotalAttendu = NbJoueurs * stepCount; // Approximation simpliste

            setMsg(`${NbValidations} validations trouvées sur ${TotalAttendu} attendues.`);
        } catch (e) {
            setMsg("Erreur check scores");
        }
    };

    const handleValidate = async (idJ: number, idLvl: number, step: number) => {
        if (!confirm(`Valider Step ${step} pour ce joueur ?`)) return;
        try {
            await validateStep(idJ, idLvl, step, 100); // Score arbitraire 100
            if (onRefresh) onRefresh();
            // Rafraichir les scores locaux pour la matrice
            handleCheckStatus();
        } catch (e) {
            alert("Erreur validation");
        }
    };

    const handleForceLevel = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLvlId = parseInt(e.target.value);
        const stepConfig = STEPS.find(s => s.id === newLvlId);
        if (!stepConfig) return;

        if (!confirm(`Forcer l'équipe vers ${stepConfig.label} ?`)) return;

        try {
            await saveTeamProgress(equipe.id, newLvlId, stepConfig.code);
            if (onRefresh) onRefresh();
        } catch (e) {
            alert("Erreur changement niveau");
        }
    }

    const handleAddPlayer = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPlayerName.trim()) return;
        setIsAdding(true);
        try {
            await addNewJoueurEquipe(newPlayerName, equipe.id);
            setNewPlayerName('');
            if (onRefresh) onRefresh();
        } catch (err: any) {
            console.error("Erreur ajout joueur:", err);
            alert(err.message || "Erreur lors de l'ajout du joueur");
        } finally {
            setIsAdding(false);
        }
    };

    // Helper pour la matrice: est-ce que ce joueur a validé ce step ?
    const isStepValidated = (idJ: number, stepNum: number) => {
        return scores.some(s => s.id_j == idJ && s.step == stepNum);
    }

    // Charger les scores au changement d'équipe ou de niveau
    React.useEffect(() => {
        handleCheckStatus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [equipe.id, equipe.progression.id_lvl]);

    const handleNextLevel = async () => {
        const currentLvl = equipe.progression.id_lvl;
        try {
            // 1. Vérifier si tout le monde a fini
            const check = await checkTeamLevelCompletion(equipe.id, currentLvl);

            if (!check.status) {
                // Pas fini
                const missing = check.missing?.join(", ");
                alert(`Impossible de passer au niveau suivant.\n${check.missing?.length} joueur(s) n'ont pas fini :\n${missing}`);
                return;
            }

            // 2. Trouver le prochain niveau
            // On suppose que les IDs se suivent (1, 2, 3...) ou on regarde dans STEPS
            const currentIndex = STEPS.findIndex(s => s.id === currentLvl);
            if (currentIndex === -1 || currentIndex === STEPS.length - 1) {
                alert("Dernier niveau atteint !");
                return;
            }

            const nextStep = STEPS[currentIndex + 1];

            if (confirm(`Tout le monde a validé !\nPasser l'équipe au niveau ${nextStep.id} : ${nextStep.label} ?`)) {
                await saveTeamProgress(equipe.id, nextStep.id, nextStep.code);
                if (onRefresh) onRefresh();
            }

        } catch (e) {
            console.error(e);
            alert("Erreur lors de la vérification du niveau");
        }
    };

    const handleBulkValidate = async (step: number) => {
        const playersToValidate = equipe.joueurs.filter(j => !isStepValidated(j.id, step));

        if (playersToValidate.length === 0) {
            alert("Tous les joueurs ont déjà validé cette étape !");
            return;
        }

        if (!confirm(`Valider l'étape ${step} pour ${playersToValidate.length} joueur(s) ?`)) return;

        try {
            setMsg(`Validation en cours pour ${playersToValidate.length} joueurs...`);
            // On lance toutes les validations en parallèle
            await Promise.all(playersToValidate.map(j => validateStep(j.id, equipe.progression.id_lvl, step, 100)));

            setMsg("Validation groupée terminée !");
            if (onRefresh) onRefresh();
            handleCheckStatus();
        } catch (e) {
            console.error(e);
            alert("Erreur lors de la validation groupée");
        }
    };

    return (
        <div className="group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 flex flex-col h-full">
            {/* Header Carte Equipe */}
            {/* Header Carte Equipe */}
            <div className="relative p-5 bg-gradient-to-b from-slate-800 to-slate-900">
                <div className="flex justify-between items-start z-10 relative">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-1">
                            {equipe.nom}
                        </h2>
                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-800">
                            Code: {equipe.code}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-slate-400">Niveau Actuel</div>
                        <div className="font-bold text-white">{equipe.progression.current_step}</div>
                    </div>
                </div>

                {/* ADMIN CONTROLS: LEVEL & SYNC */}
                <div className="mt-4 pt-4 border-t border-slate-700/50 flex flex-col gap-2">
                    <div className="flex gap-2">
                        <select
                            value={equipe.progression.id_lvl}
                            onChange={handleForceLevel}
                            className="bg-slate-950 text-white text-xs p-1 rounded border border-slate-700 flex-1"
                        >
                            {STEPS.map(s => <option key={s.id} value={s.id}>{s.id}. {s.label}</option>)}
                        </select>
                        <button
                            onClick={handleCheckStatus}
                            className="bg-yellow-600 hover:bg-yellow-500 text-white text-xs px-2 py-1 rounded"
                        >
                            Verif Sync
                        </button>
                    </div>
                    <button
                        onClick={handleNextLevel}
                        className="w-full bg-green-600 hover:bg-green-500 text-white text-xs font-bold py-1.5 rounded flex items-center justify-center gap-1 transition-colors"
                    >
                        <span>Niveau Suivant</span>
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                    {msg && <div className="text-[10px] text-orange-300 italic">{msg}</div>}
                </div>
            </div>


            {/* Liste des Joueurs */}
            <div className="p-5 flex-grow">

                {/* BULK ACTIONS */}
                <div className="mb-4 pb-4 border-b border-slate-800/50">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Validation Rapide
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {Array.from({ length: getStepCount(equipe.progression.id_lvl) }).map((_, i) => {
                            const stepNum = i + 1;
                            return (
                                <button
                                    key={stepNum}
                                    onClick={() => handleBulkValidate(stepNum)}
                                    className="bg-blue-900/30 hover:bg-blue-800/50 text-blue-300 border border-blue-800/50 text-[10px] px-2 py-1 rounded transition-colors"
                                >
                                    Valider Step {stepNum} (Tous)
                                </button>
                            )
                        })}
                    </div>
                </div>

                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Membres ({equipe.joueurs.length})
                </h3>

                <ul className="space-y-2 mb-4">
                    {equipe.joueurs.length > 0 ? (
                        equipe.joueurs.map((joueur) => (
                            <li
                                key={joueur.id}
                                className={`flex items-center justify-between p-2 rounded-lg 
                  ${joueur.is_gm
                                        ? 'bg-purple-900/20 border border-purple-500/30'
                                        : 'bg-slate-800/50 border border-slate-800'
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${joueur.is_gm ? 'bg-purple-400' : 'bg-slate-500'}`} />
                                    <span className={joueur.is_gm ? 'font-medium text-purple-200' : 'text-slate-300'}>
                                        {joueur.nom}
                                    </span>
                                </div>

                                {/* MATRICE DE VALIDATION */}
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
                                                className={`
                                                    w-5 h-5 flex items-center justify-center rounded text-[9px] font-bold border
                                                    ${done
                                                        ? 'bg-green-500/20 text-green-400 border-green-500/50'
                                                        : 'bg-slate-800 text-slate-500 border-slate-700 hover:bg-slate-700'
                                                    }
                                                `}
                                                title={`Valider Step ${stepNum}`}
                                            >
                                                {stepNum}
                                            </button>
                                        )
                                    })}
                                </div>

                                {joueur.is_gm && (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                                        GM
                                    </span>
                                )}
                            </li>
                        ))
                    ) : (
                        <li className="text-sm text-slate-600 italic py-2 text-center">
                            Aucun joueur
                        </li>
                    )}
                </ul>

                {/* Formulaire ajout joueur */}
                <form onSubmit={handleAddPlayer} className="flex gap-2 mt-auto pt-2 border-t border-slate-800/50">
                    <input
                        type="text"
                        value={newPlayerName}
                        onChange={(e) => setNewPlayerName(e.target.value)}
                        placeholder="Nouveau joueur..."
                        className="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-600 focus:border-blue-500 outline-none"
                    />
                    <button
                        type="submit"
                        disabled={isAdding || !newPlayerName.trim()}
                        className="bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white px-2 py-1 rounded text-xs transition-colors disabled:opacity-50"
                    >
                        {isAdding ? '+' : 'Ajouter'}
                    </button>
                </form>
            </div>

            {/* Footer Carte */}
            <div className="px-5 py-3 bg-slate-950/50 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500">
                <span>ID: #{equipe.id}</span>
                <span>En attente...</span>
            </div>
        </div>
    );
}
