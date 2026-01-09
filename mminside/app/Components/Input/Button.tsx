import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary";
    isLoading?: boolean;
};

export function Button({
                           variant = "primary",
                           className = "",
                           isLoading = false,
                           disabled,
                           children,
                           ...props
                       }: Props) {
    const base =
        "rounded-[15px] px-6 py-4 text-xs font-semibold uppercase shadow-md transition active:scale-95 flex items-center justify-center";
    const variants = {
        primary: "bg-[#FFB8B8] text-black hover:bg-[#ffacac] disabled:opacity-50",
        secondary:
            "bg-white border-2 border-[#F0F0F0] text-gray-500 hover:bg-gray-50 shadow-sm disabled:opacity-50",
    };

    return (
        <button
            className={`${base} ${variants[variant]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? "..." : children}
        </button>
    );
}
