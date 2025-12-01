<<<<<<< HEAD
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr">
        <body>{children}</body>
        </html>
    )
}
=======
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Import du CSS global (si tu en as un)

// Configuration de la police (optionnel mais recommandé)
const inter = Inter({ subsets: ["latin"] });

// Métadonnées pour le SEO (titre de l'onglet, description)
export const metadata: Metadata = {
    title: "Mon Application Next.js",
    description: "Créée avec Next.js",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
        <body className={inter.className}>
        {/* C'est ici que le contenu de tes pages sera injecté */}
        {children}
        </body>
        </html>
    );
}
>>>>>>> origin/PROD
