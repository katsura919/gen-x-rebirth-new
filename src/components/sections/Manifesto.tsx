'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const Manifesto: React.FC = () => {
    return (
        <section className="py-20 md:py-40 bg-white relative overflow-hidden" id="about">
            <div className="grid-w relative">
                <div className="hidden md:block col-span-1 md:col-span-4 border-r border-black-8 h-full absolute top-0 bottom-0 left-0"></div>

                <div className="col-span-full md:col-start-5 md:col-span-7 pt-20 pb-12 relative z-10">
                    <h2 className="text-[2rem] md:text-[3rem] lg:text-[3.5rem] leading-[1.1] font-serif font-light italic">
                        You were taught to be strong. Low-maintenance. Grateful.
                        <br /><br />
                        You learned how to survive.
                        <br />
                        No one taught you how to arrive.
                        <br /><br />
                        Gen X Rebirth is for women who are done living in reaction mode—and ready to rebuild a life that actually fits who they are now.
                    </h2>
                </div>

                {/* Rotating Circle Decoration */}
                <motion.div
                    className="absolute bottom-0 right-0 w-[20rem] h-[20rem] border border-black-8 rounded-full pointer-events-none hidden lg:block translate-x-1/3 translate-y-1/3"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                    <div className="absolute top-1/2 left-0 w-full h-px bg-black-8 -translate-y-1/2"></div>
                    <div className="absolute top-0 left-1/2 w-px h-full bg-black-8 -translate-x-1/2"></div>
                </motion.div>
            </div>

            <div className="grid-w mt-20">
                <div className="col-span-full md:col-span-4 md:pr-10 relative">
                    <div className="aspect-video w-full relative overflow-hidden bg-gray-100">
                        <video
                            className="absolute inset-0 w-full h-full object-cover"
                            src="https://www.prototypestudio.fr/wp-content/uploads/2025/03/prototype-showreel-about.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    </div>
                </div>
                <div className="col-span-full md:col-span-8 pt-10 md:pt-0 flex items-center md:pl-10">
                    <a href="#quiz" className="flex items-center gap-4 group">
                        <span className="w-2 h-2 bg-black rounded-full group-hover:w-4 transition-all duration-300"></span>
                        <span className="font-serif italic text-xl">Take the free quiz</span>
                    </a>
                </div>
            </div>
        </section>
    );
};
