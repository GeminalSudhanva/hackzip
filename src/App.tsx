import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AuthDrawer from './components/AuthDrawer';
import Footer from './components/Footer';
import { CinematicLightning } from './components/ui/CinematicLightning';

import Home from './pages/Home';
import Event from './pages/Event';
import Accommodation from './pages/Accommodation';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-black font-sans text-white selection:bg-white selection:text-black relative overflow-x-hidden">
        {/* Fixed Parallax Background */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0a0014]">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/galaxy/1920/1080')] bg-cover bg-center opacity-20 mix-blend-screen"></div>
          
          {/* Abstract Color Orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/30 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[150px]"></div>
          <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-pink-600/20 blur-[100px]"></div>

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0014]/50 to-[#0a0014]/90"></div>
        </div>

        {/* Cinematic Lightning Effect */}
        <CinematicLightning />

        <div className="relative z-10">
          <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
          <AuthDrawer isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
          
          <Routes>
            <Route path="/" element={<Home onOpenAuth={() => setIsAuthOpen(true)} />} />
            <Route path="/event" element={<Event />} />
            <Route path="/accommodation" element={<Accommodation />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </Router>
  );
}
