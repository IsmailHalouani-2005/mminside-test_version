// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./pages/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            animation: {
                "spin-slow": "spin 1.5s linear infinite",
            },
            fontFamily: {
                raleway: ["var(--font-raleway)", "sans-serif"],
            },
        },
    },
    plugins: [],
};

export default config;
