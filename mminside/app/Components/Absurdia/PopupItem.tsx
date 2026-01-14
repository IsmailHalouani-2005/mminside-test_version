import { Button, PopupItemProps } from "./UI";

export function PopupItem({ popup, onClose, setRef }: PopupItemProps) {
    return (
        <div
            ref={setRef}
            className="absolute max-w-xs rounded-2xl border p-4 text-[12px] pointer-events-auto backdrop-blur-md transition-all duration-300 animate-in zoom-in-50"
            style={{
                top: `${popup.top}px`,
                left: `${popup.left}px`,
                width: "min(20rem, calc(100vw - 24px))",
                maxHeight: "calc(100dvh - 24px)",
                overflow: "auto",
                backgroundColor: popup.bg.replace("1)", "0.15)"), // Make background semi-transparent
                borderColor: "rgba(255,255,255,0.2)",
                color: "white",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                transform: `rotate(${popup.rotate}deg)`,
            }}
        >
            <div className="flex items-start justify-between gap-4 mb-2">
                <div className="font-bold uppercase tracking-widest text-[10px] opacity-50">Signal_Inutile</div>
                <button
                    className="h-6 w-6 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-[10px]"
                    onClick={() => onClose(popup.id)}
                    aria-label="Fermer popup"
                >
                    ✕
                </button>
            </div>
            <div className="mb-4 leading-relaxed font-medium">{popup.text}</div>
            <Button variant="ghost" className="w-full py-1 text-[10px] uppercase font-black" onClick={() => alert("Action effectuée: absolument rien n'a changé.")}>
                Confirmer
            </Button>
        </div>
    );
}
