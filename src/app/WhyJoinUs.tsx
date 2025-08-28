// src/app/components/WhyJoinUs.tsx
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiCpu, FiUsers, FiAward, FiZap, FiGitPullRequest } from 'react-icons/fi';

const features = [
  {
    icon: <FiCode className="w-8 h-8" />,
    title: "Hands-on Coding",
    description: "Work on real-world projects with guidance from experienced developers",
    color: "from-green-400 to-cyan-500"
  },
  {
    icon: <FiCpu className="w-8 h-8" />,
    title: "Cutting-edge Tech",
    description: "Learn and work with the latest technologies and frameworks",
    color: "from-blue-400 to-indigo-500"
  },
  {
    icon: <FiUsers className="w-8 h-8" />,
    title: "Collaborative Environment",
    description: "Team up with like-minded peers on exciting projects",
    color: "from-purple-400 to-pink-500"
  },
  {
    icon: <FiAward className="w-8 h-8" />,
    title: "Hackathons & Competitions",
    description: "Test your skills against the best and win prizes",
    color: "from-yellow-400 to-orange-500"
  },
  {
    icon: <FiZap className="w-8 h-8" />,
    title: "Workshops & Sessions",
    description: "Regular learning sessions from industry experts",
    color: "from-red-400 to-pink-500"
  },
  {
    icon: <FiGitPullRequest className="w-8 h-8" />,
    title: "Open Source Contributions",
    description: "Make meaningful contributions to real open-source projects",
    color: "from-indigo-400 to-purple-500"
  }
];

export default function WhyJoinUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section 
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-black py-20 px-4"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: Math.random() * 1000, y: Math.random() * 1000 }}
            animate={{
              x: [0, Math.random() * 500 - 250],
              y: [0, Math.random() * 500 - 250]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute text-gray-500 text-xs font-mono"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          >
            {i % 3 === 0 ? "<Code/>" : i % 2 === 0 ? "// BIAS_CC" : "const innovate = true;"}
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
              Why Join Our
            </span>{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              Coding Community?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            At BIAS Coding Club, we do not just write code - we create the future.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              <div className="p-8 h-full">
                <div className={`flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden px-8 py-4 rounded-full text-white font-bold text-lg"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 animate-gradient-x" />
            <span className="absolute inset-1 rounded-[inherit] bg-gray-900/90 hover:bg-gray-900/70 transition-all" />
            <span className="relative flex items-center justify-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-cyan-300">
                Ready to Start Your Coding Journey?
              </span>
              <span className="ml-3 text-cyan-300">→</span>
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Floating tech elements */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl" />
    </section>
  );
}