import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen text-white overflow-hidden bg-black">
      <div className="absolute inset-0">
        <video 
            src="https://www.prototypestudio.fr/wp-content/uploads/2025/04/prorotype_showreel_loop.mp4" 
            className="w-full h-full object-cover opacity-80"
            autoPlay 
            loop 
            muted 
            playsInline 
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="grid-w h-full relative z-10 pb-10 content-end">
        <div className="col-span-full flex flex-col items-center justify-end h-full">
            <div className="text-center mb-10">
                 <h1 className="text-[3rem] md:text-[5rem] lg:text-[7rem] leading-[0.9] uppercase font-sans tracking-tight">
                    Creative house <br/>
                    <em className="font-serif font-light lowercase">for</em> daring brands
                 </h1>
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