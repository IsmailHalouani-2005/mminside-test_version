"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

interface TransitionContextType {
    navigateWithTransition: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextType | null>(null);

export const useTransition = () => {
    const context = useContext(TransitionContext);
    if (!context) {
        throw new Error("useTransition must be used within a TransitionProvider");
    }
    return context;
};

export const TransitionProvider = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const pathname = usePathname();
    const [isCovering, setIsCovering] = useState(false);

    // Fonction déclenchée par le lien
    const navigateWithTransition = (href: string) => {
        if (href === pathname) return; // Ne rien faire si on est déjà sur la page
        setIsCovering(true); // Fait descendre le rideau

        // On attend que l'animation de descente soit finie (500ms) avant de changer de page
        setTimeout(() => {
            router.push(href);
        }, 500);
    };

    // Dès que le chemin change (la page est chargée), on remonte le rideau
    useEffect(() => {
        // On ajoute un petit délai pour être sûr que la nouvelle page est prête
        const timeout = setTimeout(() => {
            setIsCovering(false);
        }, 500); // Le rideau reste en bas un court instant puis remonte

        return () => clearTimeout(timeout);
    }, [pathname]);

    return (
        <TransitionContext.Provider value={{ navigateWithTransition }}>
            {children}
            
            {/* L'écran blanc d'animation */}
            <div
                className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-transform duration-500 ease-in-out pointer-events-none ${
                    isCovering ? "translate-y-0" : "-translate-y-full"
                }`}
            >
                <h1 className="text-4xl font-bold text-black font-raleway tracking-widest">
                    MMInside
                </h1>
            </div>
        </TransitionContext.Provider>
    );
};
