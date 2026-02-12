'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
    return (
        <section className="relative w-full h-[100vh] text-white overflow-hidden bg-black">
            <div className="absolute inset-0">
                <img
                    src="https://res.cloudinary.com/drpxke63n/image/upload/v1770885427/Angelic_Breath_m51skw.png"
                    alt="Hero background"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>

            <div className="grid-w h-full relative z-10 pb-10 content-end">
                <div className="col-span-full flex flex-col items-center justify-end h-full">
                    <div className="text-center mb-10">
                        <h1 className="text-[3rem] md:text-[5rem] lg:text-[7rem] leading-[0.9] uppercase font-sans tracking-tight">
                            Gen X <br />
                            <em className="font-serif font-light normal-case">Rebirth</em>
                        </h1>
                        <p className="text-[1.2rem] md:text-[1.5rem] lg:text-[2rem] font-serif italic mt-8 max-w-4xl mx-auto px-4">
                            Own Your Life. Reclaim Your Authority. Begin Again—On Your Terms.
                        </p>
                    </div>

                    <motion.div
                        className="w-full h-px bg-white/30"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                    ></motion.div>

                    <div className="mt-10">
                        <span className="font-serif italic text-lg">Scroll</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
