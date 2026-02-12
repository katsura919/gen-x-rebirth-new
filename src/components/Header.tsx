'use client';

import React, { useEffect, useState } from 'react';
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
        <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${isMenuOpen ? 'bg-transparent text-black' : isScrolled ? 'bg-white text-black' : 'bg-transparent text-white mix-blend-difference'}`}>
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
                        <a href="#journey" className="relative group overflow-hidden">
                            <div className="flex items-center transition-transform duration-300 group-hover:-translate-x-full">
                                <span>Journey</span>
                                <span className="absolute left-full pl-2 whitespace-nowrap normal-case font-serif italic">your path</span>
                            </div>
                        </a>
                        <a href="#about" className="relative group overflow-hidden">
                            <div className="flex items-center transition-transform duration-300 group-hover:-translate-x-full">
                                <span>About</span>
                                <span className="absolute left-full pl-2 whitespace-nowrap normal-case font-serif italic">the work</span>
                            </div>
                        </a>
                        <button onClick={onMenuToggle} className="relative group overflow-hidden">
                            <div className="flex items-center transition-transform duration-300 group-hover:-translate-x-full">
                                <span>Quiz</span>
                                <span className="absolute left-full pl-2 whitespace-nowrap normal-case font-serif italic">start here</span>
                            </div>
                        </button>
                    </div>

                    <div className="flex gap-x-1 ml-8">
                        <a href="https://calendly.com/genxrebirth" target="_blank" rel="noopener noreferrer" className="font-serif italic normal-case">Book Call</a>
                    </div>
                </div>
            </div>
        </header>
    );
};
