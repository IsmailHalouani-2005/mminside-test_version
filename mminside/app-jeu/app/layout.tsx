import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Escape Game MMI",
  description: "Experience interactive V1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
