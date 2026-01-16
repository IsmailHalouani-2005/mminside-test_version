import { useState, useEffect } from 'react';
import { getDashboardData, DashboardEquipe } from '@/services/api';

// On réexporte les types pour ne pas casser le code existant qui importerait depuis ici
export type Equipe = DashboardEquipe;
export type Joueur = DashboardEquipe['joueurs'][0];

export function useDashboard() {
    const [equipes, setEquipes] = useState<Equipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

    const refresh = async () => {
        try {
            const data = await getDashboardData();
            setEquipes(data);
            setError(null);
        } catch (err) {
            console.error("Erreur de fetch:", err);
            // On n'affiche l'erreur que si c'est au premier chargement pour éviter le clignotement
            if (loading) setError("Impossible de charger les données du dashboard.");
        } finally {
            setLoading(false);
            setLastUpdated(new Date());
        }
    };

    useEffect(() => {
        refresh();
        const intervalId = setInterval(refresh, 3000);
        return () => clearInterval(intervalId);
    }, []); // eslint-disable-next-line react-hooks/exhaustive-deps

    return { equipes, loading, error, lastUpdated, refresh };
}
