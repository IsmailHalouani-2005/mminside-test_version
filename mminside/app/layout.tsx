import "./globals.css";
import {ThemeProvider} from "./theme/ThemeProvider";
import {TransitionProvider} from "@/app/Components/Transition/TransitionProvider";

export default function RootLayout({children}: { children: React.ReactNode }) {
    return (
        <html lang="fr">
        <body className="h-dvh">
            <ThemeProvider>
                <TransitionProvider>
                    {children}
                </TransitionProvider>
            </ThemeProvider>
        </body>
        </html>
    );
}
