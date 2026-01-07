import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera, faExpand } from '@fortawesome/free-solid-svg-icons';

interface CardProps {
    text: string;
    iconType: 'camera' | 'scanner';
    bgColor?: string;
    fontColor?: string;
}

export const ActionCard = ({ text, iconType, bgColor = "black", fontColor = "white" }: CardProps) => {
    return (
        <div 
            className="relative w-full h-full aspect-square p-6 rounded-3xl flex flex-col shadow-[var(--shadow-custom)] border"
            style={{ backgroundColor: bgColor }}
        >
            <p 
                className="text-title1 leading-snug break-words"
                style={{ color: fontColor }}
            >
                {text}
            </p>
            <div className="absolute bottom-4 right-4 w-10 h-10 bg-main rounded-full flex items-center justify-center text-black">
                <FontAwesomeIcon icon={iconType === 'camera' ? faCamera : faExpand} />
            </div>
        </div>
    );
};
