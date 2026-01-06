import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./Components/**/*.{ts,tsx}",
        "./pages/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                main: "#FFCCCC",
                black: "#000000",
                white: "#FFFFFF",
                input_bg: "#F5F5F5",
                input_bg_2: "#BEBEBE",
                green: "#7FD374",
                orange: "#FED15E",
                red: "#FE5F5E",
                placeholder_color: "#B4B4B4",
                countdown_color: "#1E1E1E",
            },
            boxShadow: {
                custom: "0 4px 4px 0 rgba(0, 0, 0, 0.1)",
            },
            borderRadius: {
                "25px": "25px",
            },
            fontFamily: {
                raleway: ["var(--font-raleway)", "sans-serif"],
                poppins: ["var(--font-poppins)", "sans-serif"],
                geist: ["var(--font-geist-mono)", "monospace"],
            },
            fontSize: {
                title1: ["16px", { fontWeight: "600" }],
                main: ["16px", { fontWeight: "400" }],
                placeholder: ["16px", { fontWeight: "300", fontStyle: "italic" }],
                subtitle: ["12px", { fontWeight: "300", fontStyle: "italic" }],
                TitleCountdown: ["16px", { fontWeight: "400" }],
            },
        },
    },
    plugins: [],
};

export default config;