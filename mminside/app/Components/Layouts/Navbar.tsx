// app/components/Navbar.tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="relative flex items-center justify-between px-5 pt-6 pb-4">
            {/* Logo cliquable vers la page d'accueil */}
            <Link href="/" className="flex items-center space-x-2">
                <Image src="/logo.png" alt="Logo Student" width={100} height={100} />
            </Link>

            {/* Bouton burger */}
            <button
                aria-label="Menu"
                onClick={() => setOpen(!open)}
                className="relative w-9 h-9 rounded-full border border-emerald-300 flex items-center justify-center bg-white"
            >
        <span
            className={`absolute block h-0.5 w-5 rounded-full bg-emerald-400 transition-transform duration-200 ${
                open ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
            }`}
        />
                <span
                    className={`absolute block h-0.5 w-5 rounded-full bg-emerald-400 transition-opacity duration-150 ${
                        open ? 'opacity-0' : 'opacity-100'
                    }`}
                />
                <span
                    className={`absolute block h-0.5 w-5 rounded-full bg-emerald-400 transition-transform duration-200 ${
                        open ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                    }`}
                />
            </button>

            <div
                className={`absolute right-0 left-0 top-full mt-2 px-5 transition-all duration-200 ${
                    open
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
            >
                <div className="rounded-2xl bg-white shadow-xl border border-gray-100 py-4">
                    <Link
                        href="#"
                        className="block w-full text-left px-4 py-3 text-sm text-gray-800"
                    >
                        Lien 1
                    </Link>
                    <Link
                        href="#"
                        className="block w-full text-left px-4 py-3 text-sm text-gray-800"
                    >
                        Lien 2
                    </Link>
                    <Link
                        href="#"
                        className="block w-full text-left px-4 py-3 text-sm text-gray-800"
                    >
                        Lien 3
                    </Link>
                </div>
            </div>
        </nav>
    )
}
