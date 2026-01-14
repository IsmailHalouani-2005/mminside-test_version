import React, { Dispatch, SetStateAction } from "react";

export type Popup = {
    id: string;
    text: string;
    top: number;
    left: number;
    rotate: number;
    bg: string;
};

export type Screen = "home" | "form";

export interface HomeViewProps {
    onStart: () => void;
}

export interface FormViewProps {
    agree: boolean;
    setAgree: Dispatch<SetStateAction<boolean>>;
    setCaptchaOpen: Dispatch<SetStateAction<boolean>>;
    setCookieOpen: Dispatch<SetStateAction<boolean>>;
    captchaCode: string;
    userCaptcha: string;
    setUserCaptcha: (val: string) => void;
    onRefreshCaptcha: () => void;
    onValidateCaptcha: () => void;
    cookieOpen: boolean;
    captchaOpen: boolean;
    formSent: boolean;
    routerPush: (path: string) => void;
    userName: string;
    setUserName: (val: string) => void;
    userTime: string;
    setUserTime: (val: string) => void;
}

export interface PopupItemProps {
    popup: Popup;
    onClose: (id: string) => void;
    setRef: (node: HTMLDivElement | null) => void;
}

type CardProps = {
    children: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
    variant?: "glass" | "pixel" | "default";
};

export function Card({ children, style, className = "", variant = "default" }: CardProps) {
    const variants: Record<string, string> = {
        glass: "bg-white/5 border-white/20 shadow-custom backdrop-blur-sm",
        pixel: "bg-black border-4 border-white shadow-[8px_8px_0_0_rgba(0,0,0,1)]",
        default: "bg-(--color-input_bg) border-(--color-main) shadow-custom",
    };

    return (
        <div
            className={`rounded-custom border p-4 transition-all duration-200 ${variants[variant]} ${className}`}
            style={{
                fontFamily: "var(--font-poppins)",
                ...style,
            }}
        >
            {children}
        </div>
    );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger" | "success" | "ghost" | "neon";
};

export function Button({ children, variant = "primary", style, className = "", ...props }: ButtonProps) {
    const variants: Record<string, string> = {
        primary: "bg-white text-black border-black hover:bg-black hover:text-white",
        secondary: "bg-(--color-input_bg_2) text-white border-black",
        danger: "bg-(--color-newRed) text-black border-black shadow-[2px_2px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
        success: "bg-(--color-newGreen) text-black border-black shadow-[2px_2px_0_0_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none",
        ghost: "bg-transparent text-inherit border-white/20 hover:bg-white/10",
        neon: "bg-black text-(--color-newGreen) border-(--color-newGreen) uppercase tracking-widest text-[10px] font-bold shadow-[0_0_10px_rgba(109,179,99,0.3)]",
    };

    return (
        <button
            className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-all duration-150 ${variants[variant]} ${className}`}
            style={{
                fontFamily: "var(--font-raleway)",
                ...style,
            }}
            {...props}
        >
            {children}
        </button>
    );
}

interface OverlayProps {
    children: React.ReactNode;
    className?: string;
    zIndex?: number;
}

export function Overlay({ children, className = "", zIndex = 50 }: OverlayProps) {
    return (
        <div className={`fixed inset-0 flex items-center justify-center p-4 bg-black/40 ${className}`} style={{ zIndex }}>
            {children}
        </div>
    );
}
