"use client";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative w-full bg-gradient-to-t from-black via-gray-900 to-gray-800 text-white py-16 px-6 md:px-20 overflow-hidden">
      {/* Floating Code Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/50 font-mono text-xs"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 15 + 10}s infinite alternate`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {i % 3 === 0 ? "console.log('BIAS_CC')" : i % 2 === 0 ? "// Scroll More" : "<footer/>"}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Section */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Coding Club BIAS
          </h2>
          <p className="text-gray-400 text-sm">
            Birla Institute of Applied Sciences, Bhimtal
          </p>
        </div>

        {/* Center Navigation */}
        <div className="flex gap-6 text-gray-300 font-medium">
          <a href="#home" className="hover:text-cyan-400 transition-all">Home</a>
          <a href="#about" className="hover:text-cyan-400 transition-all">About</a>
          <a href="#events" className="hover:text-cyan-400 transition-all">Events</a>
          <a href="#join" className="hover:text-cyan-400 transition-all">Join Us</a>
        </div>

        {/* Right: Socials */}
        <div className="flex gap-4 text-cyan-400 text-xl">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <FaGithub className="hover:text-white transition-all" />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-white transition-all" />
          </a>
          <a href="mailto:contact@biascc.in">
            <FaEnvelope className="hover:text-white transition-all" />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative z-10 mt-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Coding Club BIAS • All rights reserved.
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
      `}</style>
    </footer>
  );
}
