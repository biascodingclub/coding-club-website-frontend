'use client';

import { FiCode, FiCpu, FiUsers, FiAward, FiZap, FiGitPullRequest } from "react-icons/fi";
import { useEffect, useRef, useMemo } from "react";

const codeSnippets = [
  "function innovate() {",
  "const create = true;",
  "// BIAS Coding Club",
  "class Developer {",
  "import { creativity } from 'mind';",
  "export default function Club() {",
  "while(learning) { code(); }",
  "interface Project { awesome: boolean; }",
  "git push origin master",
  "npm run creativity",
  "404: Limits not found",
  "try { new Idea(); } catch { tryAgain(); }",
  "docker build -t innovation .",
  "while(!succeed) { attempt++; }",
  "const skills = ['JS', 'Python', 'Rust'];",
  "// TODO: Build something amazing",
  "console.log('Hello World');",
  "<Component awesome={true} />",
  "System.out.println('Create');",
  "def solve_problem():",
  "for(let i=0; i<∞; i++) { innovate(); }",
  "public void changeWorld()"
];

const codingClubFeatures = [
  {
    id: 1,
    icon: <FiCode className="w-8 h-8" />,
    title: "Hands-on Workshops",
    description: "Interactive coding sessions with industry experts",
    bgColor: "bg-gradient-to-br from-blue-600/20 to-cyan-500/20"
  },
  {
    id: 2,
    icon: <FiCpu className="w-8 h-8" />,
    title: "Hackathons",
    description: "Compete and build innovative projects under pressure",
    bgColor: "bg-gradient-to-br from-purple-600/20 to-pink-500/20"
  },
  {
    id: 3,
    icon: <FiUsers className="w-8 h-8" />,
    title: "Peer Learning",
    description: "Collaborate with like-minded coding enthusiasts",
    bgColor: "bg-gradient-to-br from-green-600/20 to-emerald-500/20"
  },
  {
    id: 4,
    icon: <FiAward className="w-8 h-8" />,
    title: "Competitions",
    description: "Test your skills against the best coders",
    bgColor: "bg-gradient-to-br from-yellow-600/20 to-amber-500/20"
  },
  {
    id: 5,
    icon: <FiZap className="w-8 h-8" />,
    title: "Tech Talks",
    description: "Learn from leaders in the tech industry",
    bgColor: "bg-gradient-to-br from-red-600/20 to-orange-500/20"
  },
  {
    id: 6,
    icon: <FiGitPullRequest className="w-8 h-8" />,
    title: "Open Source",
    description: "Contribute to meaningful projects together",
    bgColor: "bg-gradient-to-br from-indigo-600/20 to-violet-500/20"
  }
];

interface StyleConfig {
  speed: number;
  size: string;
  opacity: string;
  color: string;
  left: string;
  top: string;
  animationDuration: string;
  animationDelay: string;
  filter: string;
  transform: string;
}

export default function CodingClubScrollSection() {
  const codeElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate stable random styles once with proper typing
  const randomStyles = useMemo<StyleConfig[]>(() => {
    return [...Array(80)].map(() => ({
      speed: Math.random() * 0.5 + 0.5,
      size: Math.random() > 0.7 ? 'text-sm' : 'text-xs',
      opacity: Math.random() > 0.6 ? 'opacity-70' : 'opacity-50',
      color: Math.random() > 0.7 ? 'text-cyan-400' : 'text-blue-400',
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 15 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
      filter: Math.random() > 0.8 ? 'blur(1px)' : 'none',
      transform: `scale(${Math.random() * 0.5 + 0.8})`,
    }));
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const centerX = containerRect.width / 2;
      const centerY = containerRect.height / 2;
      const mouseX = e.clientX - containerRect.left;
      const mouseY = e.clientY - containerRect.top;

      const moveX = (mouseX - centerX) / 30;
      const moveY = (mouseY - centerY) / 30;

      codeElementsRef.current.forEach((el) => {
        if (el) {
          const speed = parseFloat(el.getAttribute('data-speed') || '1');
          const transformX = `calc(-50% + ${moveX * speed}px)`;
          const transformY = `calc(-50% + ${moveY * speed}px)`;
          el.style.transform = `translate(${transformX}, ${transformY})`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-20 bg-gray-900 overflow-hidden"
    >
      {/* Floating Code Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {randomStyles.map((style, i) => {
          const snippet = codeSnippets[i % codeSnippets.length];

          return (
            <div
              key={i}
              ref={(el) => {
                codeElementsRef.current[i] = el;
              }}
              className={`absolute font-mono ${style.size} ${style.opacity} ${style.color}`}
              data-speed={style.speed.toString()}
              style={{
                left: style.left,
                top: style.top,
                animationName: 'float',
                animationDuration: style.animationDuration,
                animationIterationCount: 'infinite',
                animationDirection: 'alternate',
                animationDelay: style.animationDelay,
                filter: style.filter,
                transform: style.transform,
                willChange: 'transform',
              }}
            >
              {snippet}
            </div>
          );
        })}
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 mb-12 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-6">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Club
          </span>{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            Activities
          </span>
        </h2>
        <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto">
          Discover what makes our coding community special
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="relative z-10">
        <div className="snap-x-mandatory flex overflow-x-auto pb-12 scrollbar-hide">
          <div className="flex w-max space-x-8 px-8">
            {codingClubFeatures.map((feature) => (
              <div 
                key={feature.id}
                className={`snap-center flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[50vw] lg:w-[35vw] xl:w-[30vw] h-[60vh] rounded-2xl border border-gray-700/50 ${feature.bgColor} backdrop-blur-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/10`}
              >
                <div className="h-full flex flex-col p-8">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 mb-6 text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 flex-grow">{feature.description}</p>
                  <div className="mt-6">
                    <button className="px-6 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-white hover:bg-gray-700/70 transition-all">
                      Learn more →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="flex justify-center mt-8 relative z-10">
        <div className="animate-bounce text-gray-400 flex flex-col items-center">
          <span className="text-sm mb-2">Scroll horizontally</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        .snap-x-mandatory {
          scroll-snap-type: x mandatory;
        }
        .snap-center {
          scroll-snap-align: center;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes float {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-20px, -20px) rotate(2deg); }
          100% { transform: translate(-40px, -40px) rotate(0deg); }
        }
      `}</style>
    </section>
  );
}
