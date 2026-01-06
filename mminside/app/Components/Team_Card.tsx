import React from 'react';
const MissionCard = () => {
    return (
        <div className="relative w-80 h-80 bg-black rounded-25px shadow-custom p-6 flex flex-col justify-between">
            {/* Icône d'alerte en haut à gauche */}
            <div className="bg-valider w-8 h-8 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">!</span>
            </div>

            <div className="flex flex-col gap-1">
                {/* Titre de la mission */}
                <h2 className="text-white text-title1 font-poppins">
                    Mission Hacking
                </h2>
            </div>

            <div className="flex justify-between items-end">
                <div className="flex flex-col">
                    {/* Nom de l'équipe */}
                    <h3 className="text-white text-title1 font-poppins">
                        Equipe #1
                    </h3>
                    {/* Points avec le style Italic/Light */}
                    <p className="text-white text-subtitle font-poppins">
                        1285pts
                    </p>
                </div>

                {/* Bouton d'action circulaire */}
                <button className="bg-main w-12 h-12 rounded-full flex items-center justify-center shadow-custom hover:opacity-90 transition-opacity">
                    <span className="text-black text-2xl leading-none">+</span>
                </button>
            </div>
        </div>
    );
};

export default MissionCard;