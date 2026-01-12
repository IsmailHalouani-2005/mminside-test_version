"use client";

import React from "react";
import { useTransition } from "./TransitionProvider";

interface TransitionLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

export const TransitionLink = ({ href, children, className }: TransitionLinkProps) => {
    const { navigateWithTransition } = useTransition();

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // Empêche la navigation standard
        navigateWithTransition(href); // Déclenche notre navigation animée
    };

    return (
        <a href={href} onClick={handleClick} className={className}>
            {children}
        </a>
    );
};
