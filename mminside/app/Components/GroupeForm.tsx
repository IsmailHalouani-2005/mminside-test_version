// src/app/components/GroupeForm.tsx
"use client";

import {FormEvent, use, useState} from "react";
import { useRouter } from "next/navigation";
import {joinRoom} from "@/app/lib/game";

export default function GroupeForm() {
    const router = useRouter();
    const [prenom, setPrenom] = useState<string>("")
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState<boolean>(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true)
        // TODO: logique de join / create group
        try {
            // LOGIQUE REJOINDRE FIREBASE
            await joinRoom(code, prenom);

            // Si c'est bon, on va dans la salle d'attente
            router.push(`/groupe/salle-attente?code=${code}`);
        } catch (error) {
            console.error(error);
            alert("Code invalide ou erreur de connexion");
        } finally {
            setLoading(false);
        }
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="w-full max-w-xs mx-auto flex flex-col gap-3 mt-24"
        >
            <h1 className="text-xl font-bold mb-8 text-center">
                Rejoindre ou créer un groupe
            </h1>

            <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                required
                disabled={loading}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />

            <input
                type="text"
                value={code}
                disabled={loading}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Code du groupe"
                className="w-full rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />

            <button
                disabled={loading || !prenom || !code}
                type="submit"
                className="mt-2 w-full rounded-md bg-emerald-400 py-3 text-sm font-semibold text-white tracking-wide"
            >
                {loading ? "CONNEXION..." : "REJOINDRE"}
            </button>

            <div className="text-center text-xs text-gray-400 uppercase tracking-wide">
                ou
            </div>

            <button
                type="button"
                onClick={() => router.push("/groupe/nouveau")}
                className="w-full rounded-md border border-emerald-400 py-3 text-sm font-semibold text-emerald-400 tracking-wide bg-white"
            >
                CRÉER UN GROUPE
            </button>
        </form>
    );
}
