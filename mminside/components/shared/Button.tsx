import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "px-6 py-3 rounded-xl font-bold transition-transform active:scale-95";
    const variants = {
        primary: "bg-blue-600 text-white shadow-lg shadow-blue-500/30",
        secondary: "bg-gray-200 text-gray-800",
        danger: "bg-red-500 text-white",
        outline: "bg-transparent border-2 border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700"
    };

    return (
        <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};
