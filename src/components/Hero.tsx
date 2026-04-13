import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Code2, Zap, Trophy, Users } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yCards = useTransform(scrollY, [0, 1000], [0, -150]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-slate-50 pt-20">
      {/* Background Elements */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/sky/1920/1080')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-blue-100/50 to-slate-50"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/30 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-400/20 blur-[120px]" />
      </motion.div>

      {/* Curved Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-slate-50" preserveAspectRatio="none">
          <path d="M0,0 C480,120 960,120 1440,0 L1440,120 L0,120 Z"></path>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        
        {/* Main Text Content */}
        <motion.div 
          style={{ opacity: opacityText }}
          className="max-w-4xl mx-auto mt-12 lg:mt-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 font-medium text-sm mb-8 backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            Registrations Open Now
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]"
          >
            Build the Future at <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Hackfusion 2.0
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            A premier hackathon conducted by A.G.M Rural College of Engineering and Technology, Varur. 
            Innovate, collaborate, and solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-semibold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:shadow-slate-900/30 hover:-translate-y-1 flex items-center justify-center gap-2">
              Join Now
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-semibold text-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center">
              Explore Event
            </button>
          </motion.div>
        </motion.div>

        {/* Floating UI Cards (3D Depth Illusion) */}
        <motion.div 
          style={{ y: yCards }}
          className="relative w-full h-[400px] mt-20 hidden md:block perspective-1000"
        >
          {/* Center Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
            className="absolute left-1/2 top-10 -translate-x-1/2 w-80 bg-white/90 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/50 z-20"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Prize Pool</p>
                  <p className="text-2xl font-display font-bold text-slate-900">₹1,00,000</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-3/4 rounded-full"></div>
              </div>
              <p className="text-xs text-slate-500 text-right font-medium">75% Spots Filled</p>
            </div>
          </motion.div>

          {/* Left Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: -100, y: 50, rotateY: 20 }}
            animate={{ opacity: 1, x: 0, y: 0, rotateY: 15 }}
            transition={{ duration: 1, delay: 0.7, type: "spring" }}
            className="absolute left-[15%] top-32 w-64 bg-white/80 backdrop-blur-lg rounded-2xl p-5 shadow-xl border border-white/40 z-10 transform-gpu"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <Code2 className="w-5 h-5" />
              </div>
              <p className="font-display font-semibold text-slate-900">Web Dev</p>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-slate-100 rounded-full"></div>
              <div className="h-2 w-4/5 bg-slate-100 rounded-full"></div>
              <div className="h-2 w-2/3 bg-slate-100 rounded-full"></div>
            </div>
          </motion.div>

          {/* Right Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 100, y: 50, rotateY: -20 }}
            animate={{ opacity: 1, x: 0, y: 0, rotateY: -15 }}
            transition={{ duration: 1, delay: 0.8, type: "spring" }}
            className="absolute right-[15%] top-20 w-64 bg-white/80 backdrop-blur-lg rounded-2xl p-5 shadow-xl border border-white/40 z-10 transform-gpu"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Users className="w-5 h-5" />
              </div>
              <p className="font-display font-semibold text-slate-900">500+ Hackers</p>
            </div>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                  <img src={`https://picsum.photos/seed/${i}/100/100`} alt="Avatar" referrerPolicy="no-referrer" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">
                +99
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
