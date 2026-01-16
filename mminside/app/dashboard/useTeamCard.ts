import { useState, useEffect } from 'react';
import { Equipe } from './useDashboard';
import { STEPS } from '@/config/game_steps';
import { validateStep, saveTeamProgress, getTeamScores, addNewJoueurEquipe, checkTeamLevelCompletion } from '@/services/api';

// Configuration des sous-steps pour la matrice
const getStepCount = (stepId: number) => {
    switch (stepId) {
        case 1: return 1; // Rebus
        case 2: return 2; // Geoguesseur
        case 3: return 3; // MMI Explorer
        case 4: return 3; // Photo
        case 5: return 1; // Poids
        case 6: return 3; // Hacking
        case 7: return 1; // Pire Date
        default: return 1;
    }
};

export function useTeamCard(equipe: Equipe, onRefresh?: () => void) {
    const [newPlayerName, setNewPlayerName] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [scores, setScores] = useState<any[]>([]);
    const [msg, setMsg] = useState<string>("");

    // Charger les scores pour la vérification
    const handleCheckStatus = async () => {
        try {
            setMsg("Chargement...");
            const data = await getTeamScores(equipe.id, equipe.progression.id_lvl);
            setScores(data);
            const NbJoueurs = equipe.joueurs.length;
            const NbValidations = data.length;
            const stepCount = getStepCount(equipe.progression.id_lvl);
            const TotalAttendu = NbJoueurs * stepCount;
            setMsg(`${NbValidations}/${TotalAttendu} validations`);
        } catch (e) {
            setMsg("Erreur");
        }
    };

    // Valider une étape pour un joueur
    const handleValidate = async (idJ: number, idLvl: number, step: number) => {
        if (!confirm(`Valider Step ${step} pour ce joueur ?`)) return;
        try {
            await validateStep(idJ, idLvl, step, 100);
            if (onRefresh) onRefresh();
            handleCheckStatus();
        } catch (e) {
            alert("Erreur validation");
        }
    };

    // Forcer le changement de niveau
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
    };

    // Ajouter un joueur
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

    // Vérifier si une étape est validée
    const isStepValidated = (idJ: number, stepNum: number) => {
        return scores.some(s => s.id_j == idJ && s.step == stepNum);
    };

    // Passer au niveau suivant
    const handleNextLevel = async () => {
        const currentLvl = equipe.progression.id_lvl;
        try {
            const check = await checkTeamLevelCompletion(equipe.id, currentLvl);
            if (!check.status) {
                const missing = check.missing?.join(", ");
                alert(`Impossible de passer au niveau suivant.\n${check.missing?.length} joueur(s) n'ont pas fini :\n${missing}`);
                return;
            }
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

    // Validation groupée
    const handleBulkValidate = async (step: number) => {
        const playersToValidate = equipe.joueurs.filter(j => !isStepValidated(j.id, step));
        if (playersToValidate.length === 0) {
            alert("Tous les joueurs ont déjà validé cette étape !");
            return;
        }
        if (!confirm(`Valider l'étape ${step} pour ${playersToValidate.length} joueur(s) ?`)) return;
        try {
            setMsg(`Validation en cours...`);
            await Promise.all(playersToValidate.map(j => validateStep(j.id, equipe.progression.id_lvl, step, 100)));
            setMsg("Validation groupée terminée !");
            if (onRefresh) onRefresh();
            handleCheckStatus();
        } catch (e) {
            console.error(e);
            alert("Erreur lors de la validation groupée");
        }
    };

    // Charger les scores au changement d'équipe ou de niveau
    useEffect(() => {
        handleCheckStatus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [equipe.id, equipe.progression.id_lvl]);

    // Calculer les infos dérivées
    const currentStepInfo = STEPS.find(s => s.id === equipe.progression.id_lvl);
    const progress = (scores.length / (equipe.joueurs.length * getStepCount(equipe.progression.id_lvl))) * 100;

    return {
        // State
        newPlayerName,
        setNewPlayerName,
        isAdding,
        scores,
        msg,

        // Handlers
        handleCheckStatus,
        handleValidate,
        handleForceLevel,
        handleAddPlayer,
        handleNextLevel,
        handleBulkValidate,

        // Helpers
        isStepValidated,
        getStepCount,

        // Computed
        currentStepInfo,
        progress,
    };
}
