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
        "rounded-[15px] px-6 py-4 text-xs font-semibold uppercase shadow-md transition active:scale-95 flex items-center justify-center disabled:opacity-50";

    const variants = {
        primary: "bg-main text-black hover:bg-main/90",
        secondary:
            "bg-white border-2 border-input_bg_2 text-placeholder_color hover:bg-input_bg shadow-sm",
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
