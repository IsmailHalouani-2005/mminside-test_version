"use client";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faExclamationTriangle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';

interface StatusRowProps {
    text: string;
    status: 'green' | 'orange' | 'red';
    bgColor?: string;
    fontColor?: string;
}

export const StatusRow = ({ text, status, bgColor = "transparent", fontColor = "black" }: StatusRowProps) => {
    const config = {
        green: { icon: faCheckCircle, colorClass: 'text-green-500', textClass: '' },
        orange: { icon: faExclamationTriangle, colorClass: 'text-orange-500', textClass: 'italic text-gray-500' },
        red: { icon: faTimesCircle, colorClass: 'text-red-500', textClass: 'italic text-gray-500' }
    };

    return (
        <div
            className="flex items-center w-full p-4 border-t border-gray-200 transition-all"
            style={{ backgroundColor: bgColor }}
        >
            <FontAwesomeIcon
                icon={config[status].icon}
                className={`${config[status].colorClass} text-2xl`}
            />
            <span
                className={`${config[status].textClass} ml-[20px] text-content-main`}
                style={{ color: (status === 'orange' || status === 'red') ? undefined : fontColor }}
            >
                {text}
            </span>
        </div>
    );
};