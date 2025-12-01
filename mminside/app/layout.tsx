// HEAD
import type { Metadata } from "next";
import "./globals.css"; // Import du CSS global (si tu en as un)
import PreLoader from "@/app/Components/PreLoader";
import { Raleway } from "next/font/google";

const raleway = Raleway({
    variable: "--font-raleway",
});
// Métadonnées pour le SEO (titre de l'onglet, description)
export const metadata: Metadata = {
    title: "MMInside",
    description: "Amuses toi bien !",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" >
        <body  className={raleway.variable}>
        <PreLoader />
        {children}
        </body>
        </html>
    );
}

