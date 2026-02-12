'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <motion.div
            className="fixed inset-0 z-popup bg-white"
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
            <div className="relative h-full flex flex-col">
                <div className="absolute top-10 right-10 z-10">
                    <button onClick={onClose} className="flex items-center gap-2 text-lg font-serif italic hover:opacity-50 transition-opacity">
                        Close <X size={18} />
                    </button>
                </div>

                <div className="grid-w h-full pt-32 pb-10">
                    <div className="col-span-full border-b border-black pb-10 flex flex-col md:flex-row justify-between md:items-end gap-10">
                        <div className="text-[3rem] md:text-[5rem] leading-[0.9] uppercase font-sans">
                            <p>Ready to</p>
                            <p><em className="font-serif font-light normal-case">begin</em> again?</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-2 text-lg font-serif italic">
                            <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer">Book a call</a>
                            <a href="#quiz">Take the quiz</a>
                        </div>
                    </div>

                    <div className="col-span-full md:col-span-4 pt-10 border-r border-black pr-10">
                        <div className="flex flex-col gap-4 text-lg font-serif italic">
                            <h3 className="font-sans text-sm uppercase not-italic mb-2">Connect</h3>
                            <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer">Schedule a call</a>
                            <a href="#quiz">Free Quiz</a>
                        </div>
                    </div>

                    <div className="col-span-full md:col-span-8 pt-10 md:pl-10 flex flex-col justify-center">
                        <div className="w-full max-w-xl">
                            <p className="text-lg md:text-xl font-serif italic mb-6">
                                You are not too old. You are not too late. You are not asking for too much. You are at a threshold.
                            </p>
                            <p className="text-base">
                                Gen X Rebirth is what happens when a woman stops surviving and starts choosing.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
