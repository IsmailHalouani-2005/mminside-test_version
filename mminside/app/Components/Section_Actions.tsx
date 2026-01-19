"use client";

import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera, faExpand, faRss, faExclamationTriangle, faBan } from '@fortawesome/free-solid-svg-icons';
import jsQR from 'jsqr';
import { useTransition } from '@/app/Components/Transition/TransitionProvider';

interface CardProps {
    text: string;
    iconType: 'camera' | 'scanner';
    bgColor?: string;
    fontColor?: string;
    nextStep?: () => void;
    expectedCode?: string; // Code attendu pour le scanner QR
    disabled?: boolean; // Pour désactiver l'option NFC
}

export const ActionCard = ({ text, iconType, bgColor = "black", fontColor = "white", nextStep, expectedCode, disabled = false }: CardProps) => {
    const [activeMode, setActiveMode] = useState<'none' | 'camera' | 'scanner' | 'error'>('none');
    const [errorMessage, setErrorMessage] = useState("");
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number | undefined>(undefined);
    const { navigateWithTransition } = useTransition();

    // --- LOGIQUE QR CODE (Camera) ---
    const scanQRCode = () => {
        if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    canvas.height = videoRef.current.videoHeight;
                    canvas.width = videoRef.current.videoWidth;
                    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
                    
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const code = jsQR(imageData.data, imageData.width, imageData.height, {
                        inversionAttempts: "dontInvert",
                    });

                    if (code) {
                        const scannedText = code.data;
                        console.log("QR Code trouvé :", scannedText);

                        // Si un code spécifique est attendu
                        if (expectedCode) {
                            if (scannedText.toLowerCase().includes(expectedCode.toLowerCase())) {
                                // Succès
                                const stream = videoRef.current.srcObject as MediaStream;
                                stream?.getTracks().forEach(track => track.stop());
                                if (nextStep) nextStep();
                                navigateWithTransition("/pages/PageMission");
                                return;
                            } else {
                                // Erreur : Mauvais QR Code
                                const stream = videoRef.current.srcObject as MediaStream;
                                stream?.getTracks().forEach(track => track.stop());
                                
                                setErrorMessage(`"${scannedText}" n'a rien à vous dire pour le moment.`);
                                setActiveMode('error');
                                
                                // Revenir à l'état initial après 3 secondes
                                setTimeout(() => {
                                    setActiveMode('none');
                                }, 3000);
                                return;
                            }
                        } 
                        // Comportement par défaut (si pas de code attendu, ex: "suivant")
                        else if (scannedText === "suivant") {
                            const stream = videoRef.current.srcObject as MediaStream;
                            stream?.getTracks().forEach(track => track.stop());
                            if (nextStep) nextStep();
                            navigateWithTransition("/pages/PageMission");
                            return;
                        }
                    }
                }
            }
        }
        requestRef.current = requestAnimationFrame(scanQRCode);
    };

    useEffect(() => {
        if (activeMode === 'camera') {
            requestRef.current = requestAnimationFrame(scanQRCode);
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [activeMode]);

    const handleAction = async () => {
        if (disabled) return;

        if (iconType === 'camera') {
            setActiveMode('camera');
            try {
                if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                    alert("Votre navigateur ne supporte pas l'accès à la caméra.");
                    setActiveMode('none');
                    return;
                }
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.onloadedmetadata = () => {
                        videoRef.current?.play();
                    };
                }
            } catch (err) {
                console.error("Erreur caméra:", err);
                setActiveMode('none');
            }
        } else {
            // Mode Scanner NFC (Désactivé pour le moment ou non utilisé)
            // setActiveMode('scanner');
        }
    };

    return (
        <div
            className={`relative w-full h-full min-h-[15dvh] rounded-custom overflow-hidden shadow-[var(--shadow-custom)] flex items-center justify-center transition-all duration-300 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{ backgroundColor: activeMode === 'error' ? '#fee2e2' : bgColor }}
        >
            {/* ÉTAT INITIAL */}
            {activeMode === 'none' && (
                <div className="p-4 h-full w-full flex flex-col">
                    <p className="text-title1" style={{ color: fontColor }}>{text}</p>
                    <button
                        onClick={handleAction}
                        disabled={disabled}
                        className="absolute bottom-2 right-2 w-10 h-10 bg-main rounded-full flex items-center justify-center text-black hover:opacity-80 transition-transform active:scale-90 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        <FontAwesomeIcon icon={iconType === 'camera' ? faCamera : (disabled ? faBan : faExpand)} className="w-4 h-4"/>
                    </button>
                </div>
            )}

            {/* ÉTAT CAMÉRA */}
            {activeMode === 'camera' && (
                <>
                    <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="absolute inset-0 border-4 border-white/50 pointer-events-none flex items-center justify-center">
                        <p className="bg-black/50 text-white px-2 py-1 rounded text-center">
                            {expectedCode ? "Scannez le code de la personne" : "Visez le QR Code : suivant"}
                        </p>
                    </div>
                    <button 
                        onClick={() => {
                            setActiveMode('none');
                            const stream = videoRef.current?.srcObject as MediaStream;
                            stream?.getTracks().forEach(t => t.stop());
                        }}
                        className="absolute top-2 right-2 bg-white text-black px-2 py-1 rounded z-10"
                    >
                        X
                    </button>
                </>
            )}

            {/* ÉTAT ERREUR (Mauvais QR) */}
            {activeMode === 'error' && (
                <div className="flex flex-col items-center justify-center gap-2 p-4 text-center h-full w-full bg-red-100 animate-in fade-in">
                    <FontAwesomeIcon icon={faExclamationTriangle} className="text-red-500 text-3xl" />
                    <p className="text-red-800 text-sm font-bold">{errorMessage}</p>
                </div>
            )}
        </div>
    );
};
