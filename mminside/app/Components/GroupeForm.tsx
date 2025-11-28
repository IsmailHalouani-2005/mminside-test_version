// src/app/components/GroupeForm.tsx
"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function GroupeForm() {
    const router = useRouter();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // TODO: logique de join / create group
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
                required
                className="w-full rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />

            <input
                type="text"
                placeholder="Code du groupe"
                className="w-full rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />

            <button
                type="submit"
                className="mt-2 w-full rounded-md bg-emerald-400 py-3 text-sm font-semibold text-white tracking-wide"
            >
                REJOINDRE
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
