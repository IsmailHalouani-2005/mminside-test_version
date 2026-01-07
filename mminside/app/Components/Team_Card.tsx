import React from 'react';

const TeamCard = () => {
    return (
        <div className="w-full aspect-square bg-black rounded-3xl shadow-custom p-4 flex flex-col justify-between">
            <div className="flex flex-col gap-2">
                <div className=" bg-newRed w-5 h-5 rounded-full flex items-center justify-center" id="admin-group-dot-news">
                    <span className="text-white flex items-center justify-center w-5 h-5 rounded-full">!</span>
                </div>

                <div className="flex flex-col gap-1" id="admin-group-mission-name">
                    <h2 className="text-title1 text-white">
                        Mission Hacking
                    </h2>
                </div>
            </div>

            <div className="flex justify-between items-end">
                <div className="flex flex-col">
                    <h3 className="text-white text-title1 font-poppins" id="admin-group-name">
                        Equipe #1
                    </h3>
                    <p className="text-white text-subtitle font-poppins" id="admin-group-points">
                        1285pts
                    </p>
                </div>

                <button
                    className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-custom hover:opacity-80 transition-opacity" id="admin-group-button-plus">
                    <span className="text-black text-2xl leading-none">+</span>
                </button>
            </div>
        </div>
    );
};

export default TeamCard;