"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import GameNavbar from "@/app/Components/Layouts/GameNavbar";
import { createRoom } from "@/app/lib/game";
import { Button } from "@/app/Components/Input/Button";
import { InputText } from "@/app/Components/Input/InputText";
import { TempsRestant } from "@/app/Components/TempsRestant";
import { addExistantJoueurEquipe, createEquipe, createJoueur, Equipe, getEquipe, selectEquipe } from "@/services/api";
import { saveSession } from "@/lib/session";

export default function NouveauGroupePage() {
    const [prenom, setPrenom] = useState("");
    const [equipeName, setEquipeName] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const gamemasterID = await createJoueur(prenom);
            const newEquipeID = await createEquipe(equipeName, gamemasterID);
            await addExistantJoueurEquipe(gamemasterID, newEquipeID)
            const newEquipe: Equipe = await selectEquipe(newEquipeID);

            // Handle case where API might return an array
            let code = "";
            if (Array.isArray(newEquipe)) {
                if (newEquipe.length > 0) {
                    code = newEquipe[0].code;
                }
            } else if (newEquipe) {
                code = newEquipe.code;
            }

            console.log("Code récupéré:", code);

            if (code) {
                // Save session for recovery on refresh
                saveSession({
                    groupCode: code,
                    playerUid: gamemasterID.toString(),
                    playerName: prenom,
                    equipeId: newEquipeID.toString() // Ajout de l'ID équipe
                });

                router.push(`/groupe/salle-attente?code=${encodeURIComponent(code)}&prenom=${encodeURIComponent(prenom)}&uid=${gamemasterID}`);
            } else {
                console.error("Impossible de récupérer le code de l'équipe", newEquipe);
                alert("Erreur: Impossible de récupérer le code de l'équipe.");
            }
        } catch (error) {
            console.error("Erreur création:", error);
            alert("Une erreur est survenue lors de la création du groupe.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground">
            <GameNavbar showHome={false} showPlay={false} showChat={false} />
            <TempsRestant show mode="debut" startDate="2026-01-20T13:30:00+01:00" />

            <section className="flex flex-1 items-center justify-center px-6">
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto flex w-full max-w-xs flex-col items-center gap-6"
                >
                    <h1 className="mb-12 text-center text-xl font-bold text-foreground">
                        Création d&apos;un groupe
                    </h1>

                    <InputText
                        disabled={loading}
                        type="text"
                        placeholder="Prénom"
                        value={prenom}
                        onChange={(e) => setPrenom(e.target.value)}
                        required
                        className="w-full rounded-[15px] bg-input_bg px-6 py-4 text-sm text-foreground shadow-md placeholder:text-placeholder_color focus:outline-none disabled:opacity-50"
                    />

                    <InputText
                        disabled={loading}
                        type="text"
                        placeholder="Nom de l'Équipe"
                        value={equipeName}
                        onChange={(e) => setEquipeName(e.target.value)}
                        required
                        className="w-full rounded-[15px] bg-input_bg px-6 py-4 text-sm text-foreground shadow-md placeholder:text-placeholder_color focus:outline-none disabled:opacity-50"
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        isLoading={loading}
                        disabled={!prenom || !equipeName}
                    >
                        {loading ? "CRÉATION..." : "CRÉER LE GROUPE"}
                    </Button>
                </form>
            </section>
        </main>
    );
}
