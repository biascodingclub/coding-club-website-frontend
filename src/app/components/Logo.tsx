// src/app/components/Header/Logo.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center space-x-3 group"
    >
      <div className="w-14 h-14 relative transition-all duration-300 group-hover:scale-110">
        <Image
          src="/Logo.png"
          alt="BIAS Coding Club Logo"
          fill
          sizes="56px"
          className="object-contain drop-shadow-glow"
          priority
        />
      </div>

      <div className="hidden lg:block">
        <motion.h1
          whileHover={{ scale: 1.02 }}
          className="text-white font-bold text-xl bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"
        >
          BIAS Coding Club
        </motion.h1>
        <p className="text-cyan-300 text-xs font-mono mt-1">
          Birla Institute of Applied Sciences
        </p>
      </div>
    </motion.div>
  );
}
