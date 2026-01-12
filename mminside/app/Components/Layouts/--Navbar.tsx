"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/app/theme/ThemeProvider";

type NavbarProps = {
    prenom?: string;
    showHome?: boolean;
    showPlay?: boolean;
    showChat?: boolean;
};

export default function Navbar({
                                   prenom,
                                   showHome = true,
                                   showPlay = true,
                                   showChat = true,
                               }: NavbarProps) {
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <header className="flex items-center justify-between px-5 pt-6 pb-4">
                {prenom ? (
                    <p className="text-xl font-semibold text-foreground">
                        Bonjour, {prenom} !
                    </p>
                ) : (
                    <Image src="/logo.svg" alt="Logo" width={24} height={24} />
                )}

                <button
                    type="button"
                    aria-label="Basculer le thème"
                    className="flex h-9 w-9 items-center justify-center"
                    onClick={toggleTheme}
                >
                    <Image
                        src={theme === "dark" ? "/sun.svg" : "/moon.svg"}
                        alt={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
                        width={24}
                        height={24}
                    />
                </button>
            </header>

            <nav className="fixed inset-x-0 bottom-4 flex items-center justify-center gap-20">
                {showHome && (
                    <Link href="/" className="flex h-10 w-10 items-center justify-center">
                        <Image
                            src="/home.svg"
                            alt="Accueil"
                            width={24}
                            height={24}
                            className="h-6 w-6"
                        />
                    </Link>
                )}

                {showPlay && (
                    <Link href="/play" className="flex h-10 w-10 items-center justify-center">
                        <Image
                            src="/play.svg"
                            alt="Play"
                            width={24}
                            height={24}
                            className="h-6 w-6"
                        />
                    </Link>
                )}

                {showChat && (
                    <Link href="/" className="flex h-10 w-10 items-center justify-center">
                        <Image
                            src="/chat.svg"
                            alt="ChatBot"
                            width={24}
                            height={24}
                            className="h-6 w-6"
                        />
                    </Link>
                )}
            </nav>
        </>
    );
}
