"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { joinRoom } from "@/app/lib/game";

export default function GroupeForm() {
    const router = useRouter();
    const [prenom, setPrenom] = useState<string>("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await joinRoom(code, prenom);
            router.push(`/groupe/salle-attente?code=${code}&prenom=${prenom}`);        } catch (error) {
            console.error(error);
            alert("Code invalide ou erreur de connexion");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto flex w-full max-w-xs flex-col items-center justify-center gap-8"
        >

            <input
                type="text"
                placeholder="Prénom"
                value={prenom}
                required
                disabled={loading}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full rounded-[15px] bg-white px-6 py-4 text-sm shadow-md placeholder-gray-400 focus:outline-none"
            />


            <div className="flex w-full items-stretch gap-4">
                <input
                    type="text"
                    value={code}
                    disabled={loading}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Code du groupe"
                    className="flex-1 rounded-[15px] bg-white px-6 py-4 text-sm shadow-md placeholder-gray-400 focus:outline-none"
                />

                <button
                    disabled={loading || !prenom || !code}
                    type="submit"
                    className="w-full h-full rounded-[15px] bg-[#FFB8B8] py-4 text-xs font-semibold uppercase shadow-md text-black flex items-center justify-center"
                >
                    {loading ? "..." : "Rejoindre"}
                </button>

            </div>


            <div className="text-sm text-black">ou</div>

            <button
                type="button"
                onClick={() => router.push("/groupe/nouveau")}
                className="w-full rounded-[15px] bg-white px-6 py-4 text-sm font-semibold shadow-md"
            >
                Créer un groupe
            </button>
        </form>
    );
}
