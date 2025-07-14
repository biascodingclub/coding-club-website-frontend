// src/app/components/Header/index.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';
import NavLinks from './NavLinks';
import CTAButton from './CTAButton';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-gray-900/90 backdrop-blur-md py-2 shadow-xl border-b border-gray-800'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Logo />
        
        <div className="flex items-center">
          <NavLinks />
          <CTAButton />
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}