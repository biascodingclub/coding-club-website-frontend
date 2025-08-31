"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiCode,
  FiUsers,
  FiCalendar,
  FiAward,
  FiCpu,
} from "react-icons/fi";

const mobileLinks = [
  { href: "#home", icon: <FiCode />, text: "Home" },
  { href: "#about", icon: <FiUsers />, text: "About" },
  { href: "#events", icon: <FiCalendar />, text: "Events" },
  { href: "#projects", icon: <FiCpu />, text: "Projects" },
  { href: "#achievements", icon: <FiAward />, text: "Achievements" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-300 hover:text-white p-2 rounded-lg focus:outline-none"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-gray-900/95 backdrop-blur-lg z-40 pt-20 px-6"
          >
            <div className="flex flex-col space-y-6">
              {mobileLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center space-x-4 text-xl text-gray-300 hover:text-white p-4 rounded-lg hover:bg-gray-800/50 transition-all"
                >
                  <span className="text-cyan-400">{link.icon}</span>
                  <span>{link.text}</span>
                </a>
              ))}

              {/* External page link - keep Link here if /join is a separate page */}
              <a
                href="/join"
                onClick={() => setIsOpen(false)}
                className="mt-8 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-4 rounded-full text-center font-semibold shadow-lg"
              >
                Join the Club
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
