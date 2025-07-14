// src/app/components/Header/NavLinks.tsx
'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiCalendar, FiAward, FiCpu } from 'react-icons/fi';

const links = [
  { href: '/', icon: <FiCode />, text: 'Home' },
  { href: '/about', icon: <FiUsers />, text: 'About' },
  { href: '/events', icon: <FiCalendar />, text: 'Events' },
  { href: '/projects', icon: <FiCpu />, text: 'Projects' },
  { href: '/achievements', icon: <FiAward />, text: 'Achievements' },
];

export default function NavLinks() {
  return (
    <nav className="hidden md:flex items-center space-x-6">
      {links.map((link, index) => (
        <motion.div
          key={link.href}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link href={link.href} className="group flex flex-col items-center">
            <div className="flex items-center space-x-2 p-2 rounded-lg group-hover:bg-gray-800/50 transition-all">
              <span className="text-cyan-400 group-hover:text-white transition-colors">
                {link.icon}
              </span>
              <span className="font-medium text-gray-300 group-hover:text-white transition-colors">
                {link.text}
              </span>
            </div>
            <div className="h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        </motion.div>
      ))}
    </nav>
  );
}