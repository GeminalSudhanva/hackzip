import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Globe, Users, Trophy, Code, Cpu, Link as LinkIcon, Clock, Bell, Search, Plus, X, Upload, CheckCircle2, ChevronRight } from 'lucide-react';

const GlowingDivider = () => (
  <div className="w-full h-px relative flex justify-center items-center my-12">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    <div className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent blur-[2px]"></div>
    <div className="absolute w-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-400/80 to-transparent"></div>
  </div>
);

export function CollegeInfo() {
  return (
    <section className="relative z-10 bg-white/5 backdrop-blur-xl text-white px-8 py-24 max-w-[1600px] mx-auto border-t border-b border-white/10 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium tracking-wider uppercase text-gray-300">The Venue</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter leading-tight drop-shadow-lg">
            A.G.M Rural College of<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Engineering & Technology</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl font-light">
            Located in Varur, Hubballi, our campus provides the perfect ecosystem for practical learning, engineering excellence, and breakthrough innovation. Experience a state-of-the-art environment designed to foster creativity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://www.agmrcet.ac.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <Globe className="w-5 h-5" />
              <span>Official Website</span>
            </a>
            <a 
              href="https://maps.app.goo.gl/wkGrxWmJbifKKh66A" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 px-8 py-4 bg-white/10 border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all duration-300 hover:scale-105 backdrop-blur-md"
            >
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>View on Maps</span>
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-2xl rounded-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src="/agmrcollege.png" 
              alt="AGM Rural College Campus" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center space-x-2 text-white/80 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">Varur, Hubballi, Karnataka</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function EventOverview() {
  return (
    <section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="col-span-1 md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-150 duration-700"></div>
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">The Hackathon Experience</h3>
          <p className="text-gray-300 text-lg leading-relaxed font-light">
            Hackfusion 2.0 is a 24-hour build-focused hackathon designed to push your limits. We focus on real-world problem solving, taking you from a raw idea to a working prototype within a highly constrained timeframe. Expect intense coding, brilliant mentorship, and an unforgettable atmosphere.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl flex flex-col justify-center items-center text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          <Clock className="w-12 h-12 text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
          <h4 className="text-5xl font-black text-white tracking-tighter mb-2">24</h4>
          <span className="text-lg font-medium text-gray-300 uppercase tracking-widest">Hours to Build</span>
        </motion.div>
      </div>
    </section>
  );
}

export function FeesAndPrizes() {
  return (
    <section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">Investment & Returns</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">Simple registration, massive rewards. Prove your skills and take home the prize.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Registration Fee</h3>
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6 tracking-tighter">
              ₹600
            </div>
            <p className="text-gray-400 text-lg">Per team (applies across all domains). Up to 4 members per team.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function LiveTracker() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(0);

  useEffect(() => {
    fetch('/api/stats/registrations')
      .then(res => res.json())
      .then(data => {
        setTarget(data.count || 0);
      })
      .catch(err => console.error("Failed to fetch stats:", err));
  }, []);

  useEffect(() => {
    if (target === 0) return;
    
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += target / steps;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <section className="relative z-10 py-16 px-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-full py-8 px-12 flex flex-col md:flex-row items-center justify-between shadow-[0_0_40px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-center space-x-6 mb-6 md:mb-0">
          <div className="relative flex h-6 w-6">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-6 w-6 bg-green-500 border-2 border-black"></span>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl">Live Participation</h3>
            <p className="text-gray-400 text-sm">Teams registered so far</p>
          </div>
        </div>
        
        <div className="flex items-baseline space-x-2">
          <span className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 tracking-tighter tabular-nums">
            {count}
          </span>
          <span className="text-xl text-gray-500 font-bold">/ 200</span>
        </div>
      </motion.div>
    </section>
  );
}

export function Roadmap() {
  const day1 = [
    { time: "09:00 AM", title: "Reporting & Check-in", active: false },
    { time: "10:00 AM", title: "Opening Ceremony & Briefing", active: false },
    { time: "10:30 AM", title: "Problem Statement Release", active: false },
    { time: "11:00 AM", title: "Hackathon Begins", active: true },
    { time: "02:00 PM", title: "Progress Checkpoint", active: false },
    { time: "06:00 PM", title: "Evening Break", active: false },
    { time: "09:00 PM", title: "Mid Review / Interaction", active: false },
    { time: "12:00 AM", title: "Midnight Engagement", active: false },
  ];

  const day2 = [
    { time: "02:00 AM", title: "Continued Development", active: false },
    { time: "08:00 AM", title: "Final Build Phase", active: false },
    { time: "10:00 AM", title: "Submission Deadline", active: true },
    { time: "11:00 AM", title: "Evaluation Begins", active: false },
    { time: "01:00 PM", title: "Results & Prize Distribution", active: true },
  ];

  return (
    <section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">Event Roadmap</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">5th – 6th May 2026. 24 hours of non-stop building.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Day 1 */}
        <div className="relative">
          <h3 className="text-3xl font-bold text-white mb-12 flex items-center">
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm mr-4 border border-white/20">Day 1</span>
            May 5
          </h3>
          <div className="absolute left-[15px] top-[80px] bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent"></div>
          
          <div className="space-y-10">
            {day1.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-12 group"
              >
                <div className={`absolute left-0 top-1.5 w-8 h-8 rounded-full border-4 border-[#0a0014] flex items-center justify-center transition-colors duration-300 ${item.active ? 'bg-blue-500' : 'bg-white/20 group-hover:bg-white/40'}`}>
                  {item.active && <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>}
                </div>
                <div className={`text-sm font-bold mb-1 ${item.active ? 'text-blue-400' : 'text-gray-500'}`}>{item.time}</div>
                <div className={`text-xl font-bold ${item.active ? 'text-white' : 'text-gray-300'}`}>{item.title}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Day 2 */}
        <div className="relative">
          <h3 className="text-3xl font-bold text-white mb-12 flex items-center">
            <span className="bg-white/10 px-4 py-1 rounded-full text-sm mr-4 border border-white/20">Day 2</span>
            May 6
          </h3>
          <div className="absolute left-[15px] top-[80px] bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent"></div>
          
          <div className="space-y-10">
            {day2.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-12 group"
              >
                <div className={`absolute left-0 top-1.5 w-8 h-8 rounded-full border-4 border-[#0a0014] flex items-center justify-center transition-colors duration-300 ${item.active ? 'bg-purple-500' : 'bg-white/20 group-hover:bg-white/40'}`}>
                  {item.active && <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>}
                </div>
                <div className={`text-sm font-bold mb-1 ${item.active ? 'text-purple-400' : 'text-gray-500'}`}>{item.time}</div>
                <div className={`text-xl font-bold ${item.active ? 'text-white' : 'text-gray-300'}`}>{item.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MidnightExperience() {
  return (
    <section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1770&auto=format&fit=crop')] bg-cover bg-center rounded-3xl overflow-hidden relative shadow-2xl"
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        <div className="relative z-10 p-12 md:p-20 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 drop-shadow-lg">The Midnight Experience</h2>
          <p className="text-xl text-gray-300 leading-relaxed font-light mb-8">
            To maintain engagement and energy, light interactive sessions and refresh breaks will be conducted during the night phase, ensuring continuous participation and high spirits throughout the hackathon.
          </p>
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-medium">
            <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
            <span>Energy Drinks & Snacks Provided</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function GithubSubmission() {
  return (
    <section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
        <div className="flex-1">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20">
            <Code className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">GitHub Submission</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Participants will submit their final projects via GitHub. A repository link will be provided where teams must push their code before the deadline. Ensure your README is detailed and your code is clean.
          </p>
          <button className="flex items-center space-x-3 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-all duration-300 hover:scale-105">
            <LinkIcon className="w-5 h-5" />
            <span>Submission Portal (Opens Mar 4)</span>
          </button>
        </div>
        <div className="flex-1 w-full max-w-md">
          <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-6 font-mono text-sm shadow-2xl">
            <div className="flex space-x-2 mb-4 border-b border-[#30363d] pb-4">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="text-[#8b949e] mb-2">$ git add .</div>
            <div className="text-[#8b949e] mb-2">$ git commit -m "Final build for Hackfusion 2.0"</div>
            <div className="text-white mb-2">[main 1a2b3c4] Final build for Hackfusion 2.0</div>
            <div className="text-[#8b949e] mb-2">$ git push origin main</div>
            <div className="text-[#58a6ff]">Enumerating objects: 142, done.</div>
            <div className="text-[#58a6ff]">Counting objects: 100% (142/142), done.</div>
            <div className="text-[#58a6ff] mb-2">Writing objects: 100% (120/120), 4.2MB, done.</div>
            <div className="text-[#3fb950] font-bold">✓ Pushed to origin/main</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- LOST & FOUND SECTION ---

type ItemType = 'lost' | 'found';

interface ItemEntry {
  _id: string;
  type: ItemType;
  name: string;
  phone: string;
  description: string;
  location?: string;
  timestamp: Date;
}

export function LostAndFound() {
  const [activeFlow, setActiveFlow] = useState<ItemType | null>(null);
  const [items, setItems] = useState<ItemEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/items')
      .then(res => res.json())
      .then(data => {
        // Parse dates
        const parsedData = data.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }));
        setItems(parsedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch items:", err);
        setLoading(false);
      });
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    description: '',
    location: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeFlow) return;

    const newItemData = {
      type: activeFlow,
      name: formData.name,
      phone: formData.phone,
      description: formData.description,
      location: formData.location,
    };

    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newItemData)
      });
      
      if (res.ok) {
        const savedItem = await res.json();
        savedItem.timestamp = new Date(savedItem.timestamp);
        setItems([savedItem, ...items]);
        setActiveFlow(null);
        setFormData({ name: '', phone: '', description: '', location: '', notes: '' });
      }
    } catch (err) {
      console.error("Failed to submit item:", err);
    }
  };

  return (
    <section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-[40px] p-8 md:p-16 shadow-2xl relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="text-center mb-16 relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/10 border border-white/20 mb-8 shadow-xl backdrop-blur-md">
            <Search className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">Lost & Found</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Misplaced something? Found an item that doesn't belong to you? Help us keep the hackathon running smoothly by reporting it here.
          </p>
        </div>

        {/* Action Buttons */}
        <AnimatePresence mode="wait">
          {!activeFlow ? (
            <motion.div 
              key="buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col sm:flex-row justify-center gap-6 mb-20 relative z-10"
            >
              <button 
                onClick={() => setActiveFlow('lost')}
                className="flex-1 max-w-sm flex items-center justify-center space-x-3 px-8 py-6 bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/50 rounded-2xl font-bold text-xl transition-all duration-300 group backdrop-blur-md"
              >
                <Search className="w-6 h-6 text-orange-400 group-hover:scale-110 transition-transform" />
                <span className="text-white">Report Lost Item</span>
              </button>
              <button 
                onClick={() => setActiveFlow('found')}
                className="flex-1 max-w-sm flex items-center justify-center space-x-3 px-8 py-6 bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/50 rounded-2xl font-bold text-xl transition-all duration-300 group backdrop-blur-md"
              >
                <CheckCircle2 className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                <span className="text-white">Report Found Item</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-2xl mx-auto bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 mb-20 relative z-10"
            >
              <div className="flex justify-between items-center mb-8 pb-6 border-b border-white/10">
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                  {activeFlow === 'lost' ? <Search className="text-orange-400" /> : <CheckCircle2 className="text-blue-400" />}
                  {activeFlow === 'lost' ? 'Report Lost Item' : 'Report Found Item'}
                </h3>
                <button onClick={() => setActiveFlow(null)} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Your Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Phone Number</label>
                    <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Item Description</label>
                  <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors h-24 resize-none" placeholder="Describe the item in detail..." />
                </div>

                {activeFlow === 'lost' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Last Known Location</label>
                    <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="e.g., Classroom 4, 1st Floor" />
                  </div>
                )}

                {activeFlow === 'found' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Upload Image (Optional)</label>
                    <div className="w-full border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-white/40 hover:bg-white/5 transition-all cursor-pointer">
                      <Upload className="w-8 h-8 mb-2" />
                      <span className="text-sm">Click to upload or drag and drop</span>
                    </div>
                  </div>
                )}

                <button type="submit" className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${activeFlow === 'lost' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-500 hover:bg-blue-600'}`}>
                  Submit Report
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Feed */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <h3 className="text-2xl font-bold text-white">Live Feed</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${item.type === 'lost' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                      {item.type}
                    </span>
                    <span className="text-xs text-gray-500">{item.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.description}</h4>
                  {item.location && (
                    <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {item.location}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                    <span className="text-sm text-gray-300 font-medium">{item.name}</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(item.phone)}
                      className="text-sm text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      Contact
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveUpdates() {
  const updates = [
    { time: "10:45 AM", text: "Problem statements have been released on the portal.", type: "announcement" },
    { time: "11:00 AM", text: "Hackathon officially begins! Happy hacking!", type: "alert" },
    { time: "01:30 PM", text: "Lunch is being served in the main cafeteria.", type: "info" },
  ];

  return (
    <section className="relative z-10 py-16 px-8 max-w-7xl mx-auto">
      <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
            <Bell className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Live Updates</h2>
            <p className="text-gray-400 text-sm">Real-time announcements and schedule changes</p>
          </div>
        </div>
        
        <div className="space-y-6">
          {updates.map((update, i) => (
            <div key={i} className="flex gap-6 items-start group">
              <div className="text-sm font-bold text-gray-500 w-20 pt-1">{update.time}</div>
              <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 group-hover:bg-white/10 transition-colors">
                <p className="text-gray-200">{update.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
