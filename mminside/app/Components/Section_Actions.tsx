"use client";

import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera, faExpand, faRss } from '@fortawesome/free-solid-svg-icons';

interface CardProps {
    text: string;
    iconType: 'camera' | 'scanner';
    bgColor?: string;
    fontColor?: string;
}

export const ActionCard = ({ text, iconType, bgColor = "black", fontColor = "white" }: CardProps) => {
    const [activeMode, setActiveMode] = useState<'none' | 'camera' | 'scanner'>('none');
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleAction = async () => {
        if (iconType === 'camera') {
            setActiveMode('camera');
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                if (videoRef.current) videoRef.current.srcObject = stream;
            } catch (err) {
                console.error("Erreur caméra:", err);
                setActiveMode('none');
            }
        } else {
            setActiveMode('scanner');
        }
    };

    return (
        <div
            className="relative w-full h-full aspect-square rounded-3xl overflow-hidden shadow-[var(--shadow-custom)] border flex items-center justify-center transition-all duration-300"
            style={{ backgroundColor: bgColor }}
        >
            {/* ÉTAT INITIAL */}
            {activeMode === 'none' && (
                <div className="p-6 h-full w-full flex flex-col">
                    <p className="text-title1" style={{ color: fontColor }}>{text}</p>
                    <button
                        onClick={handleAction}
                        className="absolute bottom-4 right-4 w-10 h-10 bg-main rounded-full flex items-center justify-center text-black hover:opacity-80 transition-transform active:scale-90"
                    >
                        <FontAwesomeIcon icon={iconType === 'camera' ? faCamera : faExpand} className="w-5 h-5"/>
                    </button>
                </div>
            )}

            {/* ÉTAT CAMÉRA */}
            {activeMode === 'camera' && (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            )}

            {/* ÉTAT SCANNER (NFC) */}
            {activeMode === 'scanner' && (
                <div className="flex flex-col items-center justify-center gap-4">
                    <div className="relative flex items-center justify-center">
                        <FontAwesomeIcon icon={faRss} className="text-main text-5xl rotate-45 animate-pulse-brace-1" />
                        <div className="absolute w-16 h-16 border-2 border-main rounded-full animate-ping opacity-20" />
                    </div>
                </div>
            )}
        </div>
    );
};