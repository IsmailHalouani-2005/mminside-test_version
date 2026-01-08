"use client";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '@/app/globals.css';
import { faCheckCircle, faClock, faTimesCircle } from '@fortawesome/free-solid-svg-icons';

interface StatusRowProps {
    text: string;
    status: 'green' | 'orange' | 'red';
    bgColor?: string;
    fontColor?: string;
}

export const StatusRow = ({ text, status, bgColor = "transparent", fontColor = "black" }: StatusRowProps) => {
    const config = {
        green: { icon: faCheckCircle, colorClass: 'text-[var(--color-newGreen)]', textClass: '' },
        orange: { icon: faClock, colorClass: 'text-[var(--color-newOrange)]', textClass: 'italic text-gray-500' },
        red: { icon: faTimesCircle, colorClass: 'text-[var(--color-newRed)]', textClass: 'italic text-gray-500' }
    };

    return (
        <div
            className="flex items-center w-full px-2 py-4 border-b border-gray-200 transition-all"
            style={{ backgroundColor: bgColor }}
        >
            <FontAwesomeIcon
                icon={config[status].icon}
                className={`${config[status].colorClass} text-xl`}
            />
            <span
                className={`${config[status].textClass} ml-[10px] text-content-main`}
                style={{ color: (status === 'orange' || status === 'red') ? undefined : fontColor }}
            >
                {text}
            </span>
        </div>
    );
};