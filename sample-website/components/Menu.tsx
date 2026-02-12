import React from 'react';
import { motion } from 'framer-motion';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  openContact: () => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, openContact }) => {
  const menuVariants = {
    closed: { y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
    open: { y: '0%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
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
                {['Works', 'About'].map((item) => (
                    <div key={item} className="relative group cursor-pointer overflow-hidden">
                        <a href={`#${item.toLowerCase()}`} onClick={onClose} className="flex items-center gap-4 transition-transform duration-500 group-hover:translate-x-[-20px]">
                            <span>{item}</span>
                            <span className="text-[2rem] xl:text-[2.5rem] font-serif italic normal-case opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-10 group-hover:translate-x-0">
                                {item === 'Works' ? "we've done" : "our brand"}
                            </span>
                        </a>
                    </div>
                ))}
                 <div className="relative group cursor-pointer overflow-hidden" onClick={() => { onClose(); openContact(); }}>
                        <div className="flex items-center gap-4 transition-transform duration-500 group-hover:translate-x-[-20px]">
                            <span>Contact</span>
                            <span className="text-[2rem] xl:text-[2.5rem] font-serif italic normal-case opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-10 group-hover:translate-x-0">
                                us
                            </span>
                        </div>
                </div>
            </div>

            <div className="flex gap-x-6 text-xl mt-10 xl:mt-20 xl:justify-end font-sans">
                <a href="#" className="hover:opacity-50 transition-opacity">IG</a>
                <span>/</span>
                <a href="#" className="hover:opacity-50 transition-opacity">YT</a>
            </div>
        </div>
      </div>
    </motion.div>
  );
};