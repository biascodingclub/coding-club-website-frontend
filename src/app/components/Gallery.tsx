"use client";
import { useRef, useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// 3D Laptop Model Component
function LaptopModel({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/laptop.glb");

  useFrame(() => {
    if (group.current) {
      // Rotate and float motion using entire scroll progress
      group.current.rotation.y = progress * Math.PI * 4; // 2 full spins
      group.current.position.y = -0.5 + Math.sin(progress * Math.PI * 2) * 0.5;
    }
  });

  return (
    <group ref={group} position={[0, -0.2, -1.5]} scale={[1.4, 1.4, 1.4]}>
      <primitive object={scene} />
    </group>
  );
}

// Gallery Data
const codingClubGallery = [
  {
    id: 1,
    src: "/Scroll/Scroll5.png",
    alt: "Hackathon event",
    title: "Annual Hackathon",
    description: "24 hours of coding innovation",
  },
  {
    id: 2,
    src: "/Scroll/Scroll2.png",
    alt: "Workshop session",
    title: "Expert Workshops",
    description: "Learning from industry leaders",
  },
  {
    id: 3,
    src: "/Scroll/Scroll3.png",
    alt: "Team project",
    title: "Team Projects",
    description: "Collaborative coding sessions",
  },
  {
    id: 4,
    src: "/Scroll/Scroll4.png",
    alt: "Guest lecture",
    title: "Guest Lectures",
    description: "Insights from tech professionals",
  },
  {
    id: 5,
    src: "/Scroll/Scroll1.png",
    alt: "Code Battle",
    title: "Code Battles",
    description: "Competitive coding face-offs",
  },
  {
    id: 6,
    src: "/Scroll/Scroll6.png",
    alt: "Club Meet",
    title: "Monthly Meetups",
    description: "Connect, code & collaborate",
  }
];

interface FloatingStyle {
  left: string;
  top: string;
  animationDuration: string;
  animationDelay: string;
  content: string;
}

export default function CodingClubGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  // Generate stable random styles once
  const floatingStyles = useMemo<FloatingStyle[]>(() => {
    return [...Array(60)].map((_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 15 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
      content: i % 3 === 0 ? "function() {" : i % 2 === 0 ? "// BIAS_CC" : "<Code/>",
    }));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const scrolled = window.scrollY - containerRef.current.offsetTop;
      const percent = Math.min(Math.max(scrolled / (rect.height - window.innerHeight), 0), 1);

      setProgress(percent);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const translateY = -progress * (codingClubGallery.length - 1) * 100;

  return (
    <section
      ref={containerRef}
      style={{ height: `${codingClubGallery.length * 40}vh` }} // Fixed height for full scroll effect
      className="relative w-full bg-gradient-to-b from-gray-900 to-black overflow-hidden"
    >
      {/* Floating Code Background */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none z-0">
        {floatingStyles.map((style, i) => (
          <div
            key={i}
            className="absolute text-cyan-400/60 font-mono text-xs md:text-sm"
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
            {style.content}
          </div>
        ))}
      </div>

      {/* Sticky Canvas Section */}
      <div className="sticky top-0 h-screen z-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} />
            <pointLight position={[-10, -10, -10]} />
            <LaptopModel progress={progress} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>

        {/* Gallery Slide Section */}
        <div
          className="absolute top-0 left-0 w-full h-full transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${translateY}%)` }}
        >
          {codingClubGallery.map((item, index) => (
            <div
              key={item.id}
              className="h-screen w-full flex items-center justify-center relative"
            >
              <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                {/* Image */}
                <div className="relative w-full md:w-1/2 h-96 rounded-2xl overflow-hidden border-2 border-cyan-400/20 shadow-lg shadow-cyan-400/10">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                      <p className="text-cyan-200">{item.description}</p>
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                    {item.title}
                  </h2>
                  <p className="text-xl text-gray-300">{item.description}</p>
                  <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
                    View More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-400 mb-2">Scroll to navigate</span>
          <div className="relative h-12 w-6">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-400/50 rounded-full overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full animate-scrollIndicator"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-20px, -20px) rotate(5deg); }
        }
        @keyframes scrollIndicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
