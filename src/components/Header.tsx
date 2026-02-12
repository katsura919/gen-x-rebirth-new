'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';

interface HeaderProps {
    onMenuToggle: () => void;
    isMenuOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isMenuOpen ? 'bg-transparent text-black' : isScrolled ? 'bg-white text-black' : 'bg-transparent text-white'}`}>
            <div className="grid-w h-20 items-center">
                <div className="col-span-3 xl:col-span-2">
                    <a href="/" aria-label="Home">
                        <Logo className={`w-[8rem] md:w-[13rem] transition-colors duration-300 ${isMenuOpen ? 'text-black' : 'text-current'}`} />
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="col-span-9 flex justify-end xl:hidden">
                    <button onClick={onMenuToggle} className="flex items-center gap-2 font-serif italic text-lg">
                        <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
                    </button>
                </div>

                {/* Desktop Nav */}
                <div className="hidden xl:flex col-span-10 justify-end gap-x-8 uppercase text-sm font-sans tracking-wide">
                    <div className="flex gap-x-8 items-center">
                        <div className="group pointer-events-none">
                            <a href="#journey" className="relative flex pointer-events-auto transition-opacity duration-500 ease-out hover:opacity-50 xl:pr-[0.8rem]">
                                <span className="inline-block pointer-events-none">Works</span>
                            </a>
                        </div>
                        <div className="group pointer-events-none">
                            <a href="#about" className="relative flex pointer-events-auto transition-opacity duration-500 ease-out hover:opacity-50 xl:px-[0.8rem]">
                                <span className="inline-block pointer-events-none">About</span>
                            </a>
                        </div>
                        <div className="group pointer-events-none">
                            <div className="relative flex cursor-pointer pointer-events-auto transition-opacity duration-500 ease-out hover:opacity-50 xl:pl-[0.8rem]">
                                <span className="inline-block pointer-events-none">Contact</span>   
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-x-1 ml-8">
                        <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer" className="font-serif  upper-case">Book Call</a>
                    </div>
                </div>
            </div>
        </header>
    );
};
