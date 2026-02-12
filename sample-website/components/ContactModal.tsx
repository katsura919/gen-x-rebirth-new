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
                    <p>Let's</p>
                    <p><em className="font-serif font-light">work</em> together</p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2 text-lg font-serif italic">
                    <a href="mailto:hello@prototypestudio.fr">hello@prototypestudio.fr</a>
                    <a href="#">45 rue Saint Maur 75011 Paris, France</a>
                </div>
            </div>

            <div className="col-span-full md:col-span-4 pt-10 border-r border-black pr-10">
                <div className="flex flex-col gap-4 text-lg font-serif italic">
                    <a href="#">Instagram</a>
                    <a href="#">Youtube</a>
                </div>
            </div>

            <div className="col-span-full md:col-span-8 pt-10 md:pl-10 flex flex-col justify-center">
                 <form className="w-full max-w-xl relative">
                    <input 
                        type="email" 
                        placeholder="Subscribe to the newsletter" 
                        className="w-full border-b border-black py-4 bg-transparent outline-none text-2xl font-sans placeholder:text-black/50 rounded-none"
                    />
                    <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 font-serif italic text-lg hover:opacity-50 transition-opacity">
                        Ok
                    </button>
                 </form>
            </div>
        </div>
      </div>
    </motion.div>
  );
};