"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { joinRoom } from "@/app/lib/game";

export default function GroupeForm() {
    const router = useRouter();
    const [prenom, setPrenom] = useState("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // IMPORTANT : On nettoie le code (retire les espaces) pour éviter les bugs
        // " ABCD " devient "ABCD"
        const cleanCode = code.trim().toUpperCase();

        try {
            // Logique de connexion Firebase
            await joinRoom(cleanCode, prenom);

            // Redirection vers la salle d'attente
            router.push(`/groupe/salle-attente?code=${cleanCode}&prenom=${encodeURIComponent(prenom)}`);
        } catch (error) {
            console.error(error);
            alert("Impossible de rejoindre : Code invalide ou erreur de connexion.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-xs flex-col items-center gap-6">
            <h1 className="text-xl font-bold text-center mb-6 text-black">
                Rejoindre ou créer un groupe
            </h1>

            {/* Input Prénom */}
            <input
                type="text"
                placeholder="Prénom"
                required
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full rounded-[15px] bg-white px-6 py-4 text-sm shadow-md placeholder-gray-400 focus:outline-none text-black"
            />

            {/* Ligne Code + Bouton Rejoindre */}
            <div className="flex w-full gap-3">
                <input
                    type="text"
                    placeholder="Code"
                    value={code}
                    // On garde l'affichage tel quel pour l'utilisateur, mais on nettoie au submit
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    className="flex-1 min-w-0 rounded-[15px] bg-white px-6 py-4 text-sm shadow-md placeholder-gray-400 focus:outline-none text-black"
                />

                <button
                    type="submit"
                    disabled={loading || !code || !prenom}
                    className="w-1/3 rounded-[15px] bg-[#FFB8B8] px-2 py-4 text-xs font-semibold uppercase shadow-md text-black disabled:opacity-50 transition-transform active:scale-95 hover:bg-[#ffacac] flex items-center justify-center"
                >
                    {loading ? "..." : "Rejoindre"}
                </button>
            </div>

            <div className="text-center text-xs font-bold text-gray-300 uppercase tracking-wide">
                ou
            </div>

            {/* Bouton Créer (Redirection) */}
            <button
                type="button"
                onClick={() => router.push("/groupe/nouveau")}
                className="w-full rounded-[15px] bg-white border-2 border-[#F0F0F0] px-6 py-4 text-xs font-semibold uppercase shadow-sm text-gray-500 hover:bg-gray-50 transition-colors"
            >
                CRÉER UN GROUPE
            </button>
        </form>
    );
}