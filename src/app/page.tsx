'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Loader } from '@/components/Loader';
import { Header } from '@/components/Header';
import { Menu } from '@/components/Menu';
import { Hero } from '@/components/sections/Hero';
import { Manifesto } from '@/components/sections/Manifesto';
import { Works } from '@/components/sections/Works';
import { Services } from '@/components/sections/Services';
import { Footer } from '@/components/sections/Footer';
import { ContactModal } from '@/components/ContactModal';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    // Prevent scrolling when menu/loader/modal is active
    if (loading || isMenuOpen || isContactOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading, isMenuOpen, isContactOpen]);

  return (
    <div className="relative">
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Header
            onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
            isMenuOpen={isMenuOpen}
          />

          <Menu
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            openContact={() => setIsContactOpen(true)}
          />

          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
          />

          <main>
            <Hero />
            <Manifesto />
            <Works />
            <Services />
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}
