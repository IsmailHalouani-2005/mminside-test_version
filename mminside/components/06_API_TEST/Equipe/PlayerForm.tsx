'use client';

import { useState, FormEvent } from 'react';
import {createJoueur, ApiResponse, addNewJoueurEquipe} from '@/services/api';

export default function PlayerForm() {
    // On type le state (même si TS le devine souvent tout seul)
    const [nom, setNom] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState<boolean>(false);

    // e: FormEvent est obligatoire pour ne pas avoir d'erreur TS
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!nom.trim()) return;

        try {
            // On sait que createJoueur renvoie une ApiResponse<number>
            // const resultat: ApiResponse<number> = await addNewJoueurEquipe(nom, 1);
            const resultat: ApiResponse<number> = await createJoueur(nom);

            if (resultat.status) {
                setIsSuccess(true);
                setMessage(`✅ Joueur créé avec succès ! ID: ${resultat.data}`);
                setNom(''); // Reset du champ
            } else {
                setIsSuccess(false);
                setMessage(`❌ Erreur API : ${resultat.msg}`);
            }
        } catch (error) {
            setIsSuccess(false);
            setMessage("❌ Erreur de connexion au serveur (Vérifie que PHP -S tourne)");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
                <label htmlFor="nomJoueur" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom du joueur
                </label>
                <input
                    id="nomJoueur"
                    type="text"
                    placeholder="Ex: SuperMario"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none text-black"
                />
            </div>

            <button
                type="submit"
                className="bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
            >
                Créer le joueur
            </button>

            {message && (
                <div className={`p-3 rounded text-sm ${isSuccess ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message}
                </div>
            )}
        </form>
    );
}