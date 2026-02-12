'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
    openContact: () => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, openContact }) => {
    const menuVariants = {
        closed: { y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } },
        open: { y: '0%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } }
    };

    return (
        <motion.div
            className="fixed inset-0 bg-white z-[55] flex flex-col justify-end xl:justify-center overflow-hidden"
            initial="closed"
            animate={isOpen ? "open" : "closed"}
            variants={menuVariants}
        >
            <div className="grid-w h-full pt-32 pb-10 xl:pb-0">
                <div className="col-span-full flex flex-col justify-between xl:justify-center h-full">
                    <div className="flex flex-col gap-y-4 xl:gap-y-8 items-start xl:items-end text-[12vw] xl:text-[6rem] leading-[0.9] uppercase font-sans tracking-tighter">
                        {[
                            { name: 'Journey', subtitle: 'your path' },
                            { name: 'Quiz', subtitle: 'start here' }
                        ].map((item) => (
                            <div key={item.name} className="relative group cursor-pointer overflow-hidden">
                                <a href={`#${item.name.toLowerCase()}`} onClick={onClose} className="flex items-center gap-4 transition-transform duration-500 group-hover:translate-x-[-20px]">
                                    <span>{item.name}</span>
                                    <span className="text-[2rem] xl:text-[2.5rem] font-serif italic normal-case opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-10 group-hover:translate-x-0">
                                        {item.subtitle}
                                    </span>
                                </a>
                            </div>
                        ))}
                        <div className="relative group cursor-pointer overflow-hidden" onClick={() => { onClose(); openContact(); }}>
                            <div className="flex items-center gap-4 transition-transform duration-500 group-hover:translate-x-[-20px]">
                                <span>Book Call</span>
                                <span className="text-[2rem] xl:text-[2.5rem] font-serif italic normal-case opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-10 group-hover:translate-x-0">
                                    serious inquiries
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-x-6 text-xl mt-10 xl:mt-20 xl:justify-end font-sans">
                        <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity font-serif italic normal-case">Book a call</a>
                    </div>
            </div>
        </div>
        </motion.div >
    );
};
