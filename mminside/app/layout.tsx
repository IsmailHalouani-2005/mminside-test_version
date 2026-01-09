import "./globals.css";
import { ThemeProvider } from "./theme/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr">
        <body>
        <ThemeProvider>{children}</ThemeProvider>
        </body>
        </html>
    );
}
