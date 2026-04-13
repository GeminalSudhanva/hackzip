import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PLATFORM_URL } from '../../config';

export const HeroSection: React.FC<{ onRegisterClick?: () => void }> = ({ onRegisterClick }) => {
  const [stats, setStats] = useState({ count: 0 });

  useEffect(() => {
    fetch('/api/stats/registrations')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="relative w-full text-white overflow-hidden bg-transparent min-h-screen flex items-center justify-center">
      
      {/* Moving Parallax Background */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 1, -1, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0014]/40 via-[#0a0014]/80 to-[#0a0014]"></div>
      </motion.div>

      {/* Deep Color Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/40 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none" style={{ animation: 'pulse 8s infinite alternate' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[200px] mix-blend-screen pointer-events-none"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6 flex flex-col justify-center items-center w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-30 flex flex-col items-center text-center max-w-5xl mx-auto w-full"
        >
          {/* Live Participation Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-medium tracking-wider text-emerald-100">
              Live: {stats.count > 0 ? `${stats.count} Teams Registered` : 'Registrations Open'}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl lg:text-9xl font-black mb-4 tracking-tighter uppercase drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] leading-none"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50">HACK</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-500 to-emerald-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">FUSION</span>
            <span className="text-4xl md:text-6xl lg:text-7xl text-white/50 ml-2 font-light">2.0</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-4xl pb-4 font-medium bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent tracking-tight drop-shadow-lg"
          >
            Building The Future
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-gray-200 mb-10 max-w-2xl text-lg md:text-xl font-light leading-relaxed drop-shadow-md"
          >
            A 24-hour cinematic coding experience. Build the future, push your limits, and create something extraordinary at A.G.M Rural College.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full">
            <button 
              onClick={() => {
                window.location.href = PLATFORM_URL;
              }}
              className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] overflow-hidden w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative flex items-center gap-2">
                Register Now <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <Link to="/event" className="inline-flex items-center justify-center px-10 py-5 text-lg font-medium text-white transition-all duration-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 backdrop-blur-md w-full sm:w-auto">
              Explore Event
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Curved Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-[#0a0014]" preserveAspectRatio="none">
          <path d="M0,0 C480,120 960,120 1440,0 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </div>
  );
};
