"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { joinRoom } from "@/app/lib/game";
import { Button } from "@/app/Components/Input/Button";
import { InputText } from "@/app/Components/Input/InputText";

export default function GroupeForm() {
    const router = useRouter();
    const [prenom, setPrenom] = useState("");
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const cleanCode = code.trim().toUpperCase();

        try {
            await joinRoom(cleanCode, prenom);
            router.push(
                `/groupe/salle-attente?code=${cleanCode}&prenom=${encodeURIComponent(prenom)}`
            );
        } catch (error) {
            console.error(error);
            alert("Impossible de rejoindre : Code invalide ou erreur de connexion.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto flex w-full max-w-xs flex-col items-center gap-6"
        >
            {/* au lieu de text-xl/text-sm : on utilise tes tailles */}
            <h1 className="ui-title1 text-center mb-6 text-black">
                Rejoindre ou créer un groupe
            </h1>

            <InputText
                type="text"
                placeholder="Prénom"
                required
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full rounded-[15px] bg-white px-6 py-4 shadow-md text-black"
            />

            <div className="flex w-full gap-3">
                <InputText
                    type="text"
                    placeholder="Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    className="flex-1 min-w-0 rounded-[15px] bg-white px-6 py-4 shadow-md text-black"
                />

                <Button
                    type="submit"
                    className="w-1/3 px-2"
                    isLoading={loading}
                    disabled={!code || !prenom}
                    variant="primary"
                >
                    Rejoindre
                </Button>
            </div>

            {/* au lieu de text-gray-300: on prend un token “muted” existant chez toi */}
            <div className="text-center text-xs font-bold text-placeholder_color uppercase tracking-wide">
                ou
            </div>

            <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={() => router.push("/groupe/nouveau")}
            >
                Créer un groupe
            </Button>
        </form>
    );
}
