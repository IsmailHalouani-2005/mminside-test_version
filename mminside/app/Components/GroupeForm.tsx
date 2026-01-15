"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/Components/Input/Button";
import { InputText } from "@/app/Components/Input/InputText";
import { addNewJoueurEquipe, findEquipeCode } from "@/services/api";
import { saveSession } from "@/lib/session";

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
            const theEquipe = await findEquipeCode(cleanCode)
            let equipeiD;
            if (Array.isArray(theEquipe)) {
                if (theEquipe.length > 0) {
                    equipeiD = theEquipe[0].id;
                }
            } else if (theEquipe) {
                equipeiD = theEquipe.id;
            }
            console.log(equipeiD)
            const newJoueur = await addNewJoueurEquipe(prenom, equipeiD)

            // L'API renvoie un objet avec data contenant l'ID, ou directement l'ID selon l'implémentation
            // Vérifions le type de retour de addNewJoueurEquipe dans api.ts
            // Dans api.ts: return addedPlayer; où addedPlayer = await createJoueur(nom) -> return json.data (number)
            // Donc newJoueur est un number (l'ID du joueur)

            if (newJoueur) {
                // Save session for recovery on refresh
                saveSession({
                    groupCode: cleanCode,
                    playerUid: newJoueur.toString(),
                    playerName: prenom,
                    equipeId: equipeiD.toString() // Ajout de l'ID équipe
                });

                router.push(
                    `/groupe/salle-attente?code=${cleanCode}&prenom=${encodeURIComponent(prenom)}&uid=${newJoueur}`
                );
            }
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
            <h1 className="ui-title1 mb-6 text-center text-foreground">
                Rejoindre ou créer un groupe
            </h1>

            <InputText
                type="text"
                placeholder="Prénom"
                required
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full rounded-[15px] bg-input_bg px-6 py-4 text-foreground shadow-md placeholder:text-placeholder_color"
            />

            <div className="flex w-full gap-3">
                <InputText
                    type="text"
                    placeholder="Code"
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    className="min-w-0 flex-1 rounded-[15px] bg-input_bg px-6 py-4 text-foreground shadow-md placeholder:text-placeholder_color"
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

            <div className="text-center text-xs font-bold text-placeholder_color uppercase tracking-wide">
                ou
            </div>

            <Button
                type="button"
                variant="primary"
                className="w-full"
                onClick={() => router.push("/groupe/nouveau")}
            >
                Créer un groupe
            </Button>
        </form>
    );
}
