import { useState } from 'react';
import { createJoueur, createEquipe, addExistantJoueurEquipe } from '@/services/api';

interface CreateTeamFormProps {
    onSuccess: () => void;
}

export default function CreateTeamForm({ onSuccess }: CreateTeamFormProps) {
    const [teamName, setTeamName] = useState('');
    const [gmName, setGmName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            if (!teamName.trim() || !gmName.trim()) {
                throw new Error("Veuillez remplir tous les champs");
            }

            // 1. Créer le Game Master (Joueur)
            // Note: l'API createJoueur retourne l'ID directement selon api.ts
            const gmId = await createJoueur(gmName);

            // 2. Créer l'équipe avec ce GM
            const teamId = await createEquipe(teamName, gmId);

            // 3. Lier explicitement le GM à l'équipe dans la table de liaison
            // (Même si createEquipe définit la colonne 'gamemaster', il faut aussi l'entrée dans EquipeJoueurs pour qu'il apparaisse dans la liste)
            await addExistantJoueurEquipe(gmId, teamId);

            setTeamName('');
            setGmName('');
            onSuccess();
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Erreur lors de la création");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl mb-8 flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-slate-400 mb-1">Nom de l'équipe</label>
                <input
                    type="text"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="w-full bg-slate-800 border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Ex: Les Vainqueurs"
                />
            </div>

            <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-slate-400 mb-1">Nom du Game Master</label>
                <input
                    type="text"
                    value={gmName}
                    onChange={(e) => setGmName(e.target.value)}
                    className="w-full bg-slate-800 border-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
                    placeholder="Ex: Thomas"
                />
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed h-[42px]"
            >
                {isSubmitting ? '...' : 'Créer Équipe'}
            </button>

            {error && <p className="text-red-400 text-sm absolute -bottom-6">{error}</p>}
        </form>
    );
}
