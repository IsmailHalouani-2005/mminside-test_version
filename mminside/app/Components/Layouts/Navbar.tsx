"use client";

import Image from "next/image";
import Link from "next/link";

type NavbarProps = {
    prenom?: string;
    showHome?: boolean;
    showPlay?: boolean;
    showChat?:boolean;
};

export default function Navbar({
                                   prenom,
                                   showHome = true,
                                   showPlay = true,
                                   showChat = true,
                               }: NavbarProps) {
    return (
        <>
            <header className="flex items-center justify-between px-5 pt-6 pb-4">
                {prenom ? (
                    <p className="text-xl font-semibold">Bonjour, {prenom} !</p>
                ) : (
                    <Image src="/logo.svg" alt="Logo" width={24} height={24} />
                )}

                <button
                    aria-label="Basculer le thème"
                    className="flex h-9 w-9 items-center justify-center"
                >
                    <Image src="/moon.svg" alt="thème" width={24} height={24} />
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
                    <Link
                        href="/play"
                        className="flex h-10 w-10 items-center justify-center"
                    >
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
