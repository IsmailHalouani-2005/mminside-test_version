import { Card, Button, Overlay, FormViewProps } from "./UI";
import { useRouter } from "next/navigation";
import {useGameState} from "@/hooks/useGameState";

export function FormView({
    agree,
    setAgree,
    setCaptchaOpen,
    setCookieOpen,
    captchaCode,
    userCaptcha,
    setUserCaptcha,
    onRefreshCaptcha,
    onValidateCaptcha,
    cookieOpen,
    captchaOpen,
    formSent,
    userName,
    setUserName,
    userTime,
    setUserTime
}: FormViewProps) {
    const { goToNextStep } = useGameState();
    return (
        <main className="min-h-screen relative overflow-hidden flex flex-col pt-8 px-6" style={{ backgroundColor: "var(--background)" }}>
            <div className="z-10 relative">
                <h1 className="text-4xl font-black italic tracking-tighter" style={{ color: "var(--color-white)", fontFamily: "var(--font-raleway)" }}>
                    ABSURDIA
                </h1>
                <div className="text-[15px] opacity-70 mt-2 font-medium" style={{ color: "var(--color-white)", fontFamily: "var(--font-poppins)" }}>
                    Objectif: Prends ton rendez-vous avec Mr Lestideau, ensuite sors de cette page vite!!!.
                </div>
            </div>

            <section className="relative mt-8 z-10 space-y-4 max-w-md mx-auto w-full">
                <Card variant="glass" style={{ borderColor: "var(--color-main)", color: "var(--color-white)" }}>
                    <div className="text-[11px] opacity-80 uppercase font-bold tracking-wider mb-2">Lis le règlement</div>
                    <div
                        className="h-28 overflow-y-scroll rounded-xl border p-3 text-[12px] leading-relaxed"
                        style={{ backgroundColor: "var(--color-main)", borderColor: "var(--color-newGreen)", color: "var(--color-black)" }}
                    >
                        <p className="font-bold mb-1 underline">Étape 1 :</p>
                        <p className="opacity-90 mb-2">Prendre un rendez-vous avec Mr Lestideau.</p>
                        <p className="font-bold mb-1 underline">Étape 2 :</p>
                        <p className="opacity-90">Sortir de cette page (bonne chance).</p>
                    </div>
                </Card>

                <Card
                    className="flex flex-col gap-4"
                    style={{ backgroundColor: "var(--color-input_bg)", color: "var(--color-newRed)", borderColor: "var(--color-main)" }}
                >
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] font-bold opacity-70">NOM</label>
                            <input
                                placeholder="Votre nom"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                className="w-full rounded-xl px-3 py-2 text-sm outline-none border focus:ring-2 ring-black/5"
                                style={{ backgroundColor: "var(--color-white)", color: "var(--color-black)", borderColor: "var(--color-main)" }}
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[11px] font-bold opacity-70">HEURE</label>
                            <input
                                type="time"
                                value={userTime}
                                onChange={(e) => setUserTime(e.target.value)}
                                className="w-full rounded-xl px-3 py-2 text-sm outline-none border focus:ring-2 ring-black/5"
                                style={{ backgroundColor: "var(--color-white)", color: "var(--color-black)", borderColor: "var(--color-main)" }}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button variant="primary" onClick={() => setCaptchaOpen(true)}>
                            Re-vérifier
                        </Button>
                        <Button
                            variant={agree ? "danger" : "success"}
                            onClick={() => setAgree((v) => !v)}
                        >
                            {agree ? "J’accepte" : "Je refuse"}
                        </Button>
                    </div>
                </Card>

                <button
                    onClick={() => setCookieOpen(true)}
                    className="w-full py-2 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] rounded-xl border-2 border-black hover:bg-black hover:text-white transition-all shadow-[4px_4px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                >
                    Aide d'urgence
                </button>
            </section>

            {/* Cookies Overlay */}
            {cookieOpen && (
                <Overlay className="items-end md:items-center">
                    <Card
                        className="relative w-full max-w-sm mb-4 bg-white text-black border-2"
                        style={{ borderColor: "var(--color-newRed)" }}
                    >
                        <div className="text-lg font-black italic">COOKIES OBLIGATOIRES</div>
                        <p className="mt-2 text-xs opacity-80 leading-relaxed font-medium">
                            Refuser = accepter. Accepter = refuser. Appuyer sur{" "}
                            {!formSent ? (
                                <span className="opacity-50 line-through cursor-not-allowed decoration-red-500" title="Envoie le formulaire d'abord">CONTINUER</span>
                            ) : (
                                <button onClick={() => goToNextStep('06_Hacking_JacquotsBots')} className="text-(--color-newRed) font-bold underline animate-pulse">
                                    CONTINUER
                                </button>
                            )}
                            .
                        </p>
                        <button onClick={() => setCookieOpen(false)} className="absolute top-2 right-2 h-8 w-8 flex items-center justify-center font-bold text-lg hover:rotate-90 transition-transform">✕</button>
                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <Button variant="primary" onClick={() => { setCookieOpen(false); setCaptchaOpen(true); }}>Refuser</Button>
                            <Button variant="danger" onClick={() => { setCookieOpen(false); setCaptchaOpen(true); }}>Accepter</Button>
                        </div>
                    </Card>
                </Overlay>
            )}

            {/* Captcha Overlay */}
            {captchaOpen && (
                <Overlay>
                    <Card
                        className="relative w-full max-w-sm border-2"
                        style={{ backgroundColor: "var(--color-main)", borderColor: "var(--color-newGreen)", color: "var(--color-black)" }}
                    >
                        <div className="text-xl font-black italic mb-2" style={{ color: "var(--color-newRed)" }}>SÉCURITÉ HUMAINE</div>
                        <div className="p-4 bg-white/20 rounded-xl border border-black/10 mb-4 text-center">
                            <div className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Code temporaire</div>
                            <div className="text-3xl font-mono font-black tracking-widest">{captchaCode}</div>
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                            <input
                                placeholder="ENTREZ LE CODE"
                                value={userCaptcha}
                                onChange={(e) => setUserCaptcha(e.target.value)}
                                className="flex-1 rounded-xl border-2 border-black px-4 py-2 text-sm font-bold bg-white outline-none focus:ring-2 ring-black/10"
                            />
                            <Button variant="primary" onClick={onRefreshCaptcha} className="h-10 w-10 p-0 flex items-center justify-center text-xl font-bold">↻</Button>
                        </div>

                        <Button
                            variant={agree ? "danger" : "success"}
                            className="w-full py-4 uppercase font-black tracking-widest disabled:opacity-30"
                            disabled={!agree}
                            onClick={onValidateCaptcha}
                        >
                            Valider (continuer)
                        </Button>

                        <button
                            onClick={() => { setCaptchaOpen(false); setCookieOpen(true); }}
                            className="absolute -top-3 -right-3 h-12 w-12 bg-white text-black border-2 border-black rounded-full shadow-[4px_4px_0_0_#000] font-black text-xs hover:scale-110 active:scale-95 transition-all"
                        >
                            FERMER
                        </button>
                    </Card>
                </Overlay>
            )}
        </main>
    );
}
