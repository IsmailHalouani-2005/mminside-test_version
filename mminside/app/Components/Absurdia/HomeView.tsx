import { useEffect, useState } from "react";
import { HomeViewProps } from "./UI";

export function HomeView({ onStart }: HomeViewProps) {
    const textStart = "Système Absurdia v1.0.4...\nConnexion établie...\nTentative d'accès au serveur sécurisé...\nÉchec de l'authentification.\nMode toto activé.\n\nIci, je voulais juste ajouter une lignes\n\nConsigne : ";
    const [displayText, setDisplayText] = useState("");
    const [index, setIndex] = useState(0);
    const [trollLines, setTrollLines] = useState<string[]>([]);
    const [showRest, setShowRest] = useState(false);

    useEffect(() => {
        if (index < textStart.length) {
            const timer = setTimeout(() => {
                setDisplayText((prev) => prev + textStart[index]);
                setIndex((prev) => prev + 1);
            }, 25);
            return () => clearTimeout(timer);
        } else {
            setShowRest(true);
        }
    }, [index, textStart]);

    const addTrollMessage = () => {
        setTrollLines((prev) => {
            if (prev.length > 0) return prev; // Only once
            return [
                "root@absurdia:~# il faut réfléchir un peu plus",
                `░░░░░▄▄▄▄▀▀▀▀▀▀▀▀▄▄▄▄▄▄░░░░░░░
░░░░░█░░░░▒▒▒▒▒▒▒▒▒▒▒▒░░▀▀▄░░░░
░░░░█░░░▒▒▒▒▒▒░░░░░░░░▒▒▒░░█░░░
░░░█░░░░░░▄██▀▄▄░░░░░▄▄▄░░░░█░░
░▄▀▒▄▄▄▒░█▀▀▀▀▄▄█░░░██▄▄█░░░░█░
█░▒█▒▄░▀▄▄▄▀░░░░░░░░█░░░▒▒▒▒▒░█
█░▒█░█▀▄▄░░░░░█▀░░░░▀▄░░▄▀▀▀▄▒█
░█░▀▄░█▄░█▀▄▄░▀░▀▀░▄▄▀░░░░█░░█░
░░█░░░▀▄▀█▄▄░█▀▀▀▄▄▄▄▀▀█▀██░█░░
░░░█░░░░██░░▀█▄▄▄█▄▄█▄████░█░░░
░░░░█░░░░▀▀▄░█░░░█░█▀██████░█░░
░░░░░▀▄░░░░░▀▀▄▄▄█▄█▄█▄█▄▀░░█░░
░░░░░░░▀▄▄░▒▒▒▒░░░░░░░░░░▒░░░█░
░░░░░░░░░░▀▀▄▄░▒▒▒▒▒▒▒▒▒▒░░░░█░
░░░░░░░░░░░░░░▀▄▄▄▄▄░░░░░░░░█░░`
            ];
        });
    };

    return (
        <div className="relative z-10 min-h-[100dvh] flex items-center justify-center px-4 bg-black font-mono overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-green-500/5 rounded-full blur-[120px]" />
            </div>

            <div className="w-full max-w-2xl border border-green-900/40 p-6 rounded-lg bg-black/80 backdrop-blur-sm shadow-[0_0_40px_rgba(0,255,0,0.05)] relative z-10">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-6 border-b border-green-900/20 pb-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/50" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                    <div className="h-3 w-3 rounded-full bg-green-500/50" />
                    <span className="ml-2 text-[10px] text-green-700 uppercase tracking-widest">absurdia_terminal</span>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <pre className="whitespace-pre-wrap text-[var(--color-newGreen)] text-sm leading-6">
                        {displayText}
                        {showRest && (
                            <>
                                <span>accéder au </span>
                                <button
                                    type="button"
                                    onClick={onStart}
                                    className="text-[var(--color-newGreen)] hover:bg-green-500/20 px-1 transition-colors uppercase"
                                    title="Tu as trouvé ?"
                                >
                                    FORMULAIRE
                                </button>
                                <span>.</span>
                            </>
                        )}
                        {!showRest && <span className="inline-block w-2 h-4 bg-[var(--color-newGreen)] ml-1 animate-pulse align-middle" />}
                    </pre>

                    {/* Troll Messages Area */}
                    <div className="space-y-2 min-h-[40px]">
                        {trollLines.map((line, i) => (
                            <pre key={i} className="text-[var(--color-newGreen)] text-[10px] sm:text-xs font-mono animate-in fade-in slide-in-from-left-2 duration-300 opacity-60 leading-none">
                                {line}
                            </pre>
                        ))}
                    </div>

                    {/* Hidden/Subtle button within text or as a terminal action */}
                    <div className={`transition-opacity duration-1000 ${showRest ? "opacity-100" : "opacity-0"}`}>
                        <div className="mt-8 border-t border-green-900/20 pt-6 flex flex-col items-center gap-6">

                            {/* THE BIG VISIBLE TROLL BUTTON */}
                            <button
                                onClick={addTrollMessage}
                                className="group relative px-8 py-3 bg-transparent border border-green-500/30 hover:border-green-400 text-green-500/80 hover:text-green-400 rounded transition-all active:scale-95 overflow-hidden"
                            >
                                <span className="relative z-10 text-xs tracking-widest font-bold uppercase">Accéder au Formulaire</span>
                                <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </button>

                            <div className="flex items-center gap-2 w-full opacity-30">
                                <span className="text-green-800 text-[11px]">root@absurdia:~#</span>
                                <span className="text-[var(--color-newGreen)] animate-pulse">_</span>
                            </div>

                            <div className="flex gap-4 w-full opacity-20 hover:opacity-100 transition-opacity">
                                <button onClick={() => alert("Erreur fatale : logique non trouvée.")} className="text-[10px] text-red-900 hover:text-red-500 underline uppercase tracking-tighter">Annuler</button>
                                <button onClick={() => alert("Aide : Le bouton que tu ne toucheras pas est celui qui te fera avancer.")} className="text-[10px] text-blue-900 hover:text-blue-500 underline uppercase tracking-tighter">Aide</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer decorations */}
                <div className="mt-8 text-[9px] text-green-950 flex justify-between items-center italic">
                    <span>SECURE_BOOT_ENABLED</span>
                    <span>@MMI_ABSURDIA_PROJECT</span>
                </div>
            </div>
        </div>
    );
}
