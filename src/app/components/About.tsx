"use client";
import { useEffect, useMemo } from "react";
import Image from "next/image";

interface FloatingStyle {
  left: string;
  top: string;
  animationDuration: string;
  animationDelay: string;
}

export default function About() {
  useEffect(() => {}, []);

  // Generate stable random styles once
  const floatingStyles = useMemo<FloatingStyle[]>(() => {
    return [...Array(50)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 15 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
    }));
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white py-20 px-6 md:px-16 overflow-hidden">
      {/* Floating Code Background */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none z-0">
        {floatingStyles.map((style, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/50 font-mono text-sm"
            style={{
              left: style.left,
              top: style.top,
              animationName: 'float',
              animationDuration: style.animationDuration,
              animationIterationCount: 'infinite',
              animationDirection: 'alternate',
              animationDelay: style.animationDelay,
            }}
          >
            {i % 3 === 0 ? "let x = 'BIAS_CC';" : i % 2 === 0 ? "// CODE." : "<Club />"}
          </div>
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center space-y-10">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-xl">
          About the Coding Club
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
          Welcome to the heartbeat of innovation at{" "}
          <span className="text-cyan-400 font-semibold">
            Birla Institute of Applied Sciences, Bhimtal
          </span>{" "}
          — where algorithms meet ambition. The Coding Club is a vibrant community of
          passionate problem solvers, creative coders, and tech explorers, driven by the
          desire to build, break, and rebuild the digital future.
        </p>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl">
          From <span className="text-blue-400">hackathons</span> to{" "}
          <span className="text-cyan-400">weekly code jams</span>, from{" "}
          <span className="text-blue-300">guest lectures</span> to{" "}
          <span className="text-cyan-300">project showcases</span>, our club is where
          ideas turn into impactful real-world solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="px-6 py-4 rounded-xl bg-gradient-to-br from-cyan-700/20 to-blue-800/10 backdrop-blur-md border border-cyan-500/20 shadow shadow-cyan-400/10 text-white">
            💡 Creativity Meets Code
          </div>
          <div className="px-6 py-4 rounded-xl bg-gradient-to-br from-cyan-700/20 to-blue-800/10 backdrop-blur-md border border-cyan-500/20 shadow shadow-cyan-400/10 text-white">
            🔍 Weekly Challenges
          </div>
          <div className="px-6 py-4 rounded-xl bg-gradient-to-br from-cyan-700/20 to-blue-800/10 backdrop-blur-md border border-cyan-500/20 shadow shadow-cyan-400/10 text-white">
            🤝 Team Collaboration
          </div>
          <div className="px-6 py-4 rounded-xl bg-gradient-to-br from-cyan-700/20 to-blue-800/10 backdrop-blur-md border border-cyan-500/20 shadow shadow-cyan-400/10 text-white">
            🧠 Tech Talks & Workshops
          </div>
        </div>

        <button className="mt-10 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white text-lg font-medium hover:shadow-lg hover:shadow-cyan-400/30 transition-all">
          Join the Revolution 🚀
        </button>

        {/* Duty Holders */}
        <div className="mt-20 w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Meet the Core Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Secretary",
                name: "Akshika Joshi",
                image: "/Scroll/Scroll1.png"
              },
              {
                title: "Vice Secretary",
                name: "Harshit Joshi",
                image: "/Scroll/harshit_sir1.jpg"
              },
              {
                title: "Vice Secretary",
                name: "Harshit Joshi",
                image: "/Scroll/Scroll3.png"
              },
              {
                title: "Faculty Head",
                name: "Dr. Sandesh Tripathi",
                image: "/Scroll/sandesh_sir.png"
              }
            ].map((member, i) => (
              <div
                key={i}
                className="bg-gradient-to-b from-gray-800/60 to-gray-900/40 border border-cyan-500/10 rounded-2xl shadow-md shadow-cyan-300/10 p-6 backdrop-blur-sm hover:shadow-cyan-500/20 transition-all duration-300"
              >
                <div className="w-full h-48 relative rounded-xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-cyan-400">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(3deg);
          }
        }
      `}</style>
    </section>
  );
}
