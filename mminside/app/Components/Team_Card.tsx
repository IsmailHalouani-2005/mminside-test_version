import React from 'react';
const TeamCard = () => {
    return (
        <div className="w-full aspect-square bg-black rounded-3xl shadow-custom p-6 flex flex-col justify-between">
            <div className="bg-newRed w-8 h-8 rounded-full flex items-center justify-center">
                <span className="text-white flex items-center justify-center w-5 h-5 rounded-full">!</span>
            </div>

            <div className="flex flex-col gap-1">
                <h2 className="text-white text-title1 font-poppins">
                    Mission Hacking
                </h2>
            </div>

            <div className="flex justify-between items-end">
                <div className="flex flex-col">
                    <h3 className="text-white text-title1 font-poppins">
                        Equipe #1
                    </h3>
                    <p className="text-white text-subtitle font-poppins">
                        1285pts
                    </p>
                </div>

                <button className="bg-main w-12 h-12 rounded-full flex items-center justify-center shadow-custom hover:opacity-90 transition-opacity">
                    <span className="text-black text-2xl leading-none">+</span>
                </button>
            </div>
        </div>
    );
};

export default TeamCard;