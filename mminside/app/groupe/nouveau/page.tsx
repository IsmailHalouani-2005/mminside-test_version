// src/app/groupe/nouveau/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";
import {createRoom} from "@/app/lib/game";

function generateGroupCode(length = 6) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}

export default function NouveauGroupePage() {
    const [prenom, setPrenom] = useState("");
    const [loading, setLoading] = useState(false); // État de chargement
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // APPEL À FIREBASE ICI
            const { code } = await createRoom(prenom);

            // On redirige vers la salle d'attente avec le code
            // Plus besoin de passer le prénom dans l'URL, il est dans la DB !
            router.push(`/groupe/salle-attente?code=${code}`);
        } catch (error) {
            console.error("Erreur création:", error);
            alert("Erreur lors de la création du groupe");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <section className="flex-1 flex flex-col items-center justify-center px-6">
                <h1 className="text-xl font-bold mb-6 text-center">
                    Création d&apos;un groupe
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="w-full max-w-xs mx-auto flex flex-col gap-3 mt-2"
                >
                    <input
                        disabled={loading}
                        type="text"
                        placeholder="Prénom"
                        value={prenom}
                        onChange={(e) => setPrenom(e.target.value)}
                        required
                        className="w-full rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />

                    <button
                        disabled={loading}
                        type="submit"
                        className="mt-2 w-full rounded-md bg-emerald-400 py-3 text-sm font-semibold text-white tracking-wide"
                    >
                        {loading ?  "CRÉATION..." : "CRÉER LE GROUPE"}
                    </button>

                    {/*{code && (*/}
                    {/*    <p className="mt-3 text-center text-sm font-semibold text-emerald-500">*/}
                    {/*        Code de groupe : {code}*/}
                    {/*    </p>*/}
                    {/*)}*/}
                </form>
            </section>

            <footer className="py-4 text-center text-[10px] text-gray-400">
                Copyright © 2025 - MMI
            </footer>
        </main>
    );
}
