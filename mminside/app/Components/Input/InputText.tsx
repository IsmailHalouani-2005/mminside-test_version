"use client";

import { forwardRef } from "react";

const InputText = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    ({ className, type = "text", ...props }, ref) => (
        <input
            type={type}
            className={`w-full border-0 bg-transparent px-4 py-3 ui-main placeholder:text-placeholder_color focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 ${className || ""}`}
            ref={ref}
            {...props}
        />
    )
);

InputText.displayName = "InputText";
export { InputText };
