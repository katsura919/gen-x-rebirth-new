'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
    "https://picsum.photos/480/384?random=1",
    "https://picsum.photos/480/287?random=2",
    "https://picsum.photos/480/282?random=3",
    "https://picsum.photos/480/270?random=4",
    "https://picsum.photos/480/270?random=5"
];

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 800); // Slight delay before unmounting
                    return 100;
                }
                return prev + 2; // Speed of counter
            });
        }, 30);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-loader bg-white text-black"
            initial={{ y: 0 }}
            exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
            <div className="grid-w h-full relative">
                {/* Background Lines */}
                <div className="absolute top-1/2 left-0 w-full h-px bg-black-8 -translate-y-1/2 hidden xl:block"></div>
                <div className="absolute top-0 left-1/2 w-px h-full bg-black-8 -translate-x-1/2 hidden xl:block"></div>

                {/* Counter */}
                <div className="col-span-full md:col-span-1 pt-10">
                    <div className="flex gap-x-4 items-baseline">
                        <span className="text-[4rem] xl:text-[8rem] font-heading leading-none">
                            {count < 10 ? `0${count}` : count}
                        </span>
                        <span className="text-xl opacity-50">/100</span>
                    </div>
                </div>

                {/* Rapid Image Flash area - Simplified visualization */}
                <div className="col-span-full md:col-span-4 flex flex-col justify-center items-center h-full pb-20">
                    <div className="relative w-full aspect-video overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={Math.floor(count / 20)}
                                src={images[Math.min(Math.floor(count / 20), images.length - 1)]}
                                alt="Loading"
                                className="absolute inset-0 w-full h-full object-cover"
                                initial={{ opacity: 0, scale: 1.2 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            />
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
