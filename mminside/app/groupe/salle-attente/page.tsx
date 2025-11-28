// src/app/groupe/salle-attente/page.tsx
"use client";

import { useSearchParams } from "next/navigation";
import Navbar from "@/app/Components/Layouts/Navbar";

export default function SalleAttentePage() {
    const searchParams = useSearchParams();
    const prenom = searchParams.get("prenom") ?? "";
    const code = searchParams.get("code") ?? "";

    const joueurs = [prenom].filter(Boolean);

    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <section className="flex-1 flex flex-col items-center px-6 mt-6">
                <h1 className="text-xl font-bold mb-4 text-center">
                    En attente des autres joueurs...
                </h1>

                <input
                    type="text"
                    value={code}
                    readOnly
                    className="w-full max-w-xs rounded-md border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-center mb-8"
                />

                <div className="w-full max-w-xs">
                    <div className="mb-2">
                        <p className="text-sm font-bold">Joueurs</p>
                        <div className="h-0.5 w-16 bg-emerald-500 mt-1" />
                    </div>

                    <div className="flex flex-col gap-2">
                        {joueurs.map((j) => (
                            <div
                                key={j}
                                className="flex items-center gap-2 rounded-md bg-gray-100 px-4 py-3 text-sm"
                            >
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                                <span>{j}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="py-4 text-center text-[10px] text-gray-400">
                Copyright © 2025 - MMI
            </footer>
        </main>
    );
}
