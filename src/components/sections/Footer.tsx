'use client';

import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="mt-20 md:mt-40 border-t border-black bg-white overflow-hidden" id="quiz">
            {/* Top CTA */}
            <div className="grid-w py-10 md:py-20 border-b border-black">
                <div className="col-span-full md:col-span-10 xl:col-span-7 flex flex-col items-start gap-10 md:gap-20">
                    <div className="text-[3rem] md:text-[5rem] uppercase leading-[0.9] font-sans">
                        This is the <br />
                        moment of choice
                    </div>
                    <div className="flex flex-col gap-6 w-full">
                        <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                            <span className="w-2 h-2 bg-black rounded-full group-hover:w-4 transition-all duration-300"></span>
                            <span className="font-serif italic text-xl">Book a call — Serious inquiries only</span>
                        </a>
                        <a href="#quiz" className="flex items-center gap-4 group">
                            <span className="w-2 h-2 bg-black rounded-full group-hover:w-4 transition-all duration-300"></span>
                            <span className="font-serif italic text-xl">Take the free Gen X Rebirth quiz</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid-w pt-10 pb-10 md:pb-20 relative">
                <div className="col-span-full md:col-span-5 lg:col-span-4 relative order-last md:order-first mt-10 md:mt-0">
                    <div className="relative w-full aspect-square md:aspect-[4/5] overflow-hidden group cursor-pointer bg-black">
                        <video
                            src="https://www.prototypestudio.fr/wp-content/uploads/2025/03/Boucle_home_6Mo_compressed.mp4"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500 scale-110 group-hover:scale-100 transition-transform"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="w-16 h-16 border border-white rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-[0.6rem] uppercase">Play</span>
                            </span>
                        </div>
                        <span className="absolute top-4 left-4 text-white text-xs uppercase">Transform</span>
                        <span className="absolute bottom-4 right-4 text-white text-xs uppercase">2025</span>
                    </div>
                </div>

                <div className="col-span-full md:col-span-3 lg:col-span-4 flex flex-col justify-end items-start md:items-end md:text-right font-sans text-sm md:text-lg uppercase gap-2 pb-10 md:border-l border-black/10">
                    <p className="font-serif italic normal-case text-base">
                        You are not too old.<br />
                        You are not too late.<br />
                        You are not asking for too much.<br />
                        You are at a threshold.
                    </p>
                </div>

                <div className="col-span-full md:col-span-4 flex flex-col justify-end items-end gap-2 md:gap-4">
                    <a href="#journey" className="text-[3rem] md:text-[4rem] lg:text-[5rem] uppercase leading-none hover:italic font-sans transition-all">Journey</a>
                    <a href="#about" className="text-[3rem] md:text-[4rem] lg:text-[5rem] uppercase leading-none hover:italic font-sans transition-all">About</a>
                    <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer" className="text-[3rem] md:text-[4rem] lg:text-[5rem] uppercase leading-none hover:italic font-sans transition-all">Book Call</a>
                </div>
            </div>
        </footer>
    );
};
