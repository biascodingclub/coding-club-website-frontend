// src/app/components/Header/CTAButton.tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CTAButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ 
        scale: 0.95,
        transition: { duration: 0.1 }
      }}
      className="ml-6"
    >
      <Link
        href="/join"
        className="relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden font-medium rounded-full group"
      >
        {/* Gradient background that covers full button */}
        <span className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:from-blue-500 group-hover:to-cyan-400 transition-all duration-300" />
        
        {/* Glow effect on hover */}
        <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cyan-400/20 blur-md" />
        
        {/* White border glow */}
        <span className="absolute inset-0 rounded-full border-2 border-white/10 group-hover:border-white/20 transition-all" />
        
        {/* Text container with proper z-index */}
        <span className="relative z-10 flex items-center text-white">
          <span className="font-semibold tracking-wide mr-2">
            Join the Club
          </span>
          <motion.span
            initial={{ x: 0 }}
            whileHover={{ 
              x: 4,
              transition: { type: 'spring', stiffness: 500 }
            }}
            className="text-cyan-200 group-hover:text-white transition-colors"
          >
            →
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}