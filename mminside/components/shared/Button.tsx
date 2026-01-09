import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "px-6 py-3 rounded-xl font-bold transition-transform active:scale-95";
    const variants = {
        primary: "bg-blue-600 text-white shadow-lg shadow-blue-500/30",
        secondary: "bg-gray-200 text-gray-800",
        danger: "bg-red-500 text-white"
    };

    return (
        <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};
