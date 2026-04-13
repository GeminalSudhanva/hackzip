import { motion } from 'motion/react';
import { Layout, Database, Smartphone, Globe, ArrowRight } from 'lucide-react';

const GlowingDivider = () => (
  <div className="w-full h-px relative flex justify-center items-center">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent blur-[2px]"></div>
    <div className="absolute w-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-400/80 to-transparent"></div>
  </div>
);

export function HighlightStrip() {
  return (
    <section className="bg-black/40 backdrop-blur-md text-white px-8 py-24 flex flex-col md:flex-row justify-between items-center max-w-[1600px] mx-auto border-t border-b border-white/10">
      <motion.h2 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold max-w-md leading-tight mb-12 md:mb-0 tracking-tight"
      >
        Incredible solutions rendered by our hackers
      </motion.h2>
      <div className="flex gap-4 md:gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 text-white w-28 h-28 md:w-40 md:h-40 flex flex-col justify-center items-center rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
          <span className="text-3xl md:text-5xl font-black drop-shadow-md">₹1L</span>
          <span className="text-[10px] md:text-sm font-medium uppercase mt-2 text-center px-2 text-gray-300">Prize Pool</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 text-white w-28 h-28 md:w-40 md:h-40 flex flex-col justify-center items-center rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
          <span className="text-3xl md:text-5xl font-black drop-shadow-md">24H</span>
          <span className="text-[10px] md:text-sm font-medium uppercase mt-2 text-center px-2 text-gray-300">Duration</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 text-white w-28 h-28 md:w-40 md:h-40 flex flex-col justify-center items-center rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
          <span className="text-3xl md:text-5xl font-black drop-shadow-md">500+</span>
          <span className="text-[10px] md:text-sm font-medium uppercase mt-2 text-center px-2 text-gray-300">Hackers</span>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <>
      <GlowingDivider />
      <section id="event" className="bg-white/5 backdrop-blur-md text-white px-8 py-24 max-w-[1600px] mx-auto border-t border-b border-white/10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black mb-16 max-w-3xl tracking-tighter leading-tight drop-shadow-lg"
        >
          Real-time generation of optimal solutions.
        </motion.h2>
        <div className="flex flex-col md:flex-row gap-8 h-auto md:h-[500px]">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 text-white p-12 flex-1 flex flex-col justify-between rounded-2xl shadow-2xl"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight">Detailed introduction<br/>of the event</h3>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-sm">
                Hackfusion 2.0 is a premier hackathon conducted by A.G.M Rural College of Engineering and Technology, Varur. We bring together the brightest minds to collaborate, ideate, and build solutions that matter in a highly competitive and professional environment.
              </p>
            </div>
            <div className="mt-12">
              <button className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col gap-8"
          >
             <img src="/agmrcollege.png" alt="A.G.M Rural College Campus" className="w-full h-1/2 object-cover rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-500" />
             <div className="flex gap-8 h-1/2">
                <img src="/conduction.jpeg" alt="Conduction" className="w-1/2 h-full object-cover rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-500" />
                <img src="/volunteers.jpeg" alt="Volunteers" className="w-1/2 h-full object-cover rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-500" />
             </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export function Domains() {
  return (
    <>
      <GlowingDivider />
      <section className="bg-black/40 backdrop-blur-md text-white px-8 py-24 max-w-[1600px] mx-auto border-t border-b border-white/10">
        <div className="flex flex-col md:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-16 tracking-tighter leading-tight drop-shadow-lg">
              Master<br/>Innovation
            </h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center text-lg font-bold group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  <Layout className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white block">Web Development</span>
                  <span className="text-sm text-gray-300">Build responsive, accessible, and performant web applications.</span>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center text-lg font-bold group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white block">AI & ML</span>
                  <span className="text-sm text-gray-300">Develop intelligent systems and predictive models.</span>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center text-lg font-bold group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white block">Blockchain & Web3</span>
                  <span className="text-sm text-gray-300">Create decentralized applications and smart contracts.</span>
                </div>
              </div>
            </div>
            <button className="mt-16 border border-white/50 rounded-full px-8 py-3 text-sm font-bold hover:bg-white hover:text-black transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Explore Domains
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <img src="/conduction.jpeg" alt="Technology" className="w-full h-full object-cover rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-700" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </section>
    </>
  );
}

export function PrizeSection() {
  return (
    <>
      <GlowingDivider />
      <section className="bg-white/5 backdrop-blur-md text-white px-8 py-32 max-w-[1600px] mx-auto text-center border-t border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-[0.3em] text-gray-300 mb-6 drop-shadow-md">The Reward</h2>
          <div className="relative inline-block">
            <h3 className="text-7xl md:text-[12rem] font-black tracking-tighter leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 drop-shadow-[0_0_40px_rgba(255,255,255,0.4)]">
              ₹1 LAKH
            </h3>
            <div className="absolute -inset-4 bg-white/5 blur-3xl -z-10 rounded-full"></div>
          </div>
          <p className="text-xl md:text-3xl font-medium text-gray-300 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Compete for a massive prize pool. Build the future, prove your skills, and take home the ultimate reward.
          </p>
        </motion.div>
      </section>
    </>
  );
}

export function Timeline() {
  const schedule = [
    { time: "09:00 AM", title: "Check-in & Breakfast", desc: "Get your swag and fuel up." },
    { time: "11:00 AM", title: "Hacking Begins", desc: "Start building your ideas." },
    { time: "06:00 PM", title: "Mentoring Session", desc: "Get feedback from experts." },
    { time: "11:00 AM", title: "Hacking Ends", desc: "Submit your projects." },
    { time: "03:00 PM", title: "Closing Ceremony", desc: "Winners announced." },
  ];

  return (
    <>
      <GlowingDivider />
      <section className="bg-black/40 backdrop-blur-md text-white px-8 py-32 max-w-[1600px] mx-auto border-t border-b border-white/10">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-24 tracking-tighter text-center drop-shadow-lg"
          >
            24 Hours of<br/>Pure Innovation
          </motion.h2>
          
          <div className="relative border-l border-white/30 ml-4 md:ml-0 md:border-l-0 md:border-t md:flex md:justify-between pt-12">
            {schedule.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative pl-8 md:pl-0 md:pt-8 pb-12 md:pb-0 flex-1"
              >
                <div className="absolute left-[-5px] md:left-auto md:top-[-5px] w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                <div className="text-sm font-bold text-gray-300 mb-2 drop-shadow-md">{item.time}</div>
                <div className="text-xl font-bold mb-2 drop-shadow-md">{item.title}</div>
                <div className="text-sm text-gray-400">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function WhyJoin() {
  const benefits = [
    { title: "Network", desc: "Connect with top developers, mentors, and industry leaders.", icon: <Globe className="w-6 h-6" /> },
    { title: "Learn", desc: "Gain hands-on experience with cutting-edge technologies.", icon: <Database className="w-6 h-6" /> },
    { title: "Build", desc: "Turn your ideas into reality in just 24 hours.", icon: <Layout className="w-6 h-6" /> },
    { title: "Win", desc: "Compete for a massive prize pool and exclusive swag.", icon: <Smartphone className="w-6 h-6" /> },
  ];

  return (
    <>
      <GlowingDivider />
      <section className="bg-white/5 backdrop-blur-md text-white px-8 py-32 max-w-[1600px] mx-auto border-t border-b border-white/10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-tight drop-shadow-lg">
              Why You Should<br/>Participate
            </h2>
            <p className="text-gray-300 text-lg max-w-md mb-12 drop-shadow-md">
              Hackfusion 2.0 is more than just a competition. It's an opportunity to challenge yourself, learn new skills, and build something amazing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="p-6 bg-black/30 backdrop-blur-sm border border-white/10 hover:border-white/40 transition-all rounded-2xl group shadow-lg">
                  <div className="w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    {b.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-400">{b.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full h-[600px]"
          >
            <img src="https://images.unsplash.com/photo-1528901166007-3784c7dd3653?q=80&w=1740&auto=format&fit=crop" alt="Hackers collaborating" className="w-full h-full object-cover rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-700" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </section>
    </>
  );
}

export function CollegePreview() {
  return (
    <>
      <GlowingDivider />
      <section id="accommodation" className="bg-black/40 backdrop-blur-md text-white px-8 py-32 max-w-[1600px] mx-auto text-center border-t border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-[0.3em] text-gray-400 mb-6 drop-shadow-md">The Venue</h2>
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight drop-shadow-lg">
            A.G.M Rural College of<br/>Engineering & Technology
          </h3>
          <p className="mt-6 text-gray-300 text-lg drop-shadow-md">Varur, Hubballi</p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full h-[50vh] md:h-[70vh] relative overflow-hidden rounded-2xl group shadow-2xl"
        >
          <img src="/agmrcollege.png?v=1" alt="A.G.M Rural College" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          <div className="absolute bottom-12 left-12 text-left">
            <div className="text-white text-3xl font-bold mb-2 drop-shadow-lg">State-of-the-art Infrastructure</div>
            <div className="text-gray-200 text-lg drop-shadow-md">Providing the perfect environment for innovation and accommodation.</div>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export function FinalCTA() {
  return (
    <section className="relative h-[70vh] bg-black/60 backdrop-blur-xl overflow-hidden flex flex-col justify-between pt-32 border-t border-white/10">
      <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1744&auto=format&fit=crop" alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen" referrerPolicy="no-referrer" />
      
      <div className="absolute top-0 left-0 w-full h-16 flex z-20 opacity-50">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='64' viewBox='0 0 120 64' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='30' height='20' fill='%23ffffff'/%3E%3Crect x='30' y='0' width='15' height='10' fill='%23ffffff'/%3E%3Crect x='60' y='0' width='40' height='15' fill='%23ffffff'/%3E%3Crect x='100' y='0' width='20' height='30' fill='%23ffffff'/%3E%3Crect x='15' y='20' width='25' height='15' fill='%23ffffff'/%3E%3Crect x='70' y='15' width='20' height='20' fill='%23ffffff'/%3E%3Crect x='105' y='30' width='15' height='15' fill='%23ffffff'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 64px',
          backgroundRepeat: 'repeat-x'
        }}></div>
      </div>

      <div className="relative z-10 text-center px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white text-3xl md:text-5xl font-bold tracking-[0.2em] uppercase max-w-4xl mx-auto leading-snug drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
        >
          WHERE IDEAS TURN INTO<br/>STUNNING PROJECTS
        </motion.h2>
      </div>
      <div className="relative z-10 w-full text-center pb-12 flex flex-col items-center">
        <div className="flex gap-4 mb-8">
          <div className="w-16 h-24 border border-white/40 rounded-full flex flex-col items-center justify-between py-4 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
             <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1 h-1 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)]"></motion.div>
             <div className="w-1 h-1 bg-white/70 rounded-full"></div>
             <div className="w-1 h-1 bg-white/40 rounded-full"></div>
          </div>
        </div>
        <h1 className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 text-[16vw] font-black leading-none tracking-tighter uppercase drop-shadow-2xl">
          Hackfusion
        </h1>
      </div>
    </section>
  );
}
