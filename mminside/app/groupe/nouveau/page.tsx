"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import { createRoom } from "@/app/lib/game";

export default function NouveauGroupePage() {
    const [prenom, setPrenom] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Appel à la fonction Firebase (crée la room + user dans la DB)
            const { code } = await createRoom(prenom);

            // 2. Redirection vers la salle d'attente
            // On passe le code et le prénom dans l'URL pour l'affichage initial immédiat
            router.push(`/groupe/salle-attente?code=${code}&prenom=${encodeURIComponent(prenom)}`);
        } catch (error) {
            console.error("Erreur création:", error);
            alert("Une erreur est survenue lors de la création du groupe.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen flex-col bg-[#F3F3F3] text-black">
            <Navbar showHome={false} showPlay={false} showChat={false}/>

            <section className="flex flex-1 items-center justify-center px-6">
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto flex w-full max-w-xs flex-col items-center gap-6"
                >
                    <h1 className="text-xl font-bold text-center mb-12">
                        Création d&apos;un groupe
                    </h1>

                    <input
                        disabled={loading}
                        type="text"
                        placeholder="Prénom"
                        value={prenom}
                        onChange={(e) => setPrenom(e.target.value)}
                        required
                        className="w-full rounded-[15px] bg-white px-6 py-4 text-sm shadow-md placeholder-gray-400 focus:outline-none disabled:opacity-50 text-black"
                    />

                    <button
                        disabled={loading || !prenom}
                        type="submit"
                        className="w-full rounded-[15px] bg-[#FFB8B8] px-6 py-4 text-xs font-semibold uppercase shadow-md text-black disabled:opacity-50 transition-transform active:scale-95"
                    >
                        {loading ? "CRÉATION..." : "CRÉER LE GROUPE"}
                    </button>
                </form>
            </section>
        </main>
    );
}