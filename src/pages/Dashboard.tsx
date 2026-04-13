import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Users, Building, CreditCard, CheckCircle2, Clock, MessageCircle, Github, Bell, Copy, FileText, Upload, AlertCircle, Lock } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [teamData, setTeamData] = useState<any>(null);
  const [updates, setUpdates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  
  // Edit states
  const [isEditingPayment, setIsEditingPayment] = useState(false);
  const [newScreenshot, setNewScreenshot] = useState<File | null>(null);
  const [newTransactionId, setNewTransactionId] = useState('');
  const [uploading, setUploading] = useState(false);

  // Countdown state
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }
    
    const fetchData = async () => {
      try {
        const [teamRes, updatesRes] = await Promise.all([
          fetch('/api/auth/me', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('/api/updates')
        ]);
        
        const team = await teamRes.json();
        if (team.error) throw new Error(team.error);
        
        const updatesData = await updatesRes.json();
        
        setTeamData(team);
        setUpdates(updatesData);
        setLoading(false);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/');
      }
    };
    
    fetchData();

    // Countdown logic (Target: Oct 15, 2026)
    const targetDate = new Date('2026-10-15T09:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance < 0) {
        clearInterval(timer);
        return;
      }
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const copyTeamCode = () => {
    if (teamData?.teamCode) {
      navigator.clipboard.writeText(teamData.teamCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePaymentUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScreenshot) return;
    
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('screenshot', newScreenshot);
      formData.append('transactionId', newTransactionId);
      
      const res = await fetch('/api/registration/payment', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      
      if (!res.ok) throw new Error('Failed to update payment');
      const updatedTeam = await res.json();
      setTeamData(updatedTeam);
      setIsEditingPayment(false);
      setNewScreenshot(null);
      setNewTransactionId('');
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div></div>;

  const isVerified = teamData.registrationStatus === 'verified';
  const isPaymentRejected = teamData.payment.status === 'rejected';

  return (
    <main className="pt-32 pb-20 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Identity Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-white/10 rounded-3xl p-8 mb-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
              Team <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">{teamData.teamName}</span>
            </h1>
            <p className="text-gray-300 text-lg flex items-center gap-2">
              <Building className="w-5 h-5 text-purple-400" /> {teamData.collegeName || 'College not set'}
            </p>
          </div>

          <div className="bg-black/50 border border-white/10 p-6 rounded-2xl text-center min-w-[250px]">
            <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider font-bold">Team Code</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-3xl font-mono font-bold text-white tracking-widest">{teamData.teamCode}</span>
              <button 
                onClick={copyTeamCode}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                title="Copy Team Code"
              >
                {copied ? <CheckCircle2 className="w-6 h-6 text-green-400" /> : <Copy className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Content Section */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Payment & Verification Section */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-400" /> Payment & Verification
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className={`p-4 rounded-2xl border flex items-center gap-4 ${
                    teamData.payment.status === 'verified' ? 'bg-green-500/10 border-green-500/30' :
                    teamData.payment.status === 'rejected' ? 'bg-red-500/10 border-red-500/30' :
                    'bg-yellow-500/10 border-yellow-500/30'
                  }`}>
                    {teamData.payment.status === 'verified' ? <CheckCircle2 className="w-8 h-8 text-green-400" /> :
                     teamData.payment.status === 'rejected' ? <AlertCircle className="w-8 h-8 text-red-400" /> :
                     <Clock className="w-8 h-8 text-yellow-400" />}
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wider font-bold">Status</p>
                      <p className="text-lg font-bold text-white capitalize">{teamData.payment.status}</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/30 border border-white/5">
                    <p className="text-sm text-gray-400 uppercase tracking-wider font-bold mb-1">Transaction ID</p>
                    <p className="text-white font-mono">{teamData.payment.transactionId || 'Not provided'}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {teamData.payment.screenshotUrl ? (
                    <div className="relative group rounded-2xl overflow-hidden border border-white/10 aspect-video bg-black/50">
                      <img src={teamData.payment.screenshotUrl} alt="Payment Proof" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href={teamData.payment.screenshotUrl} target="_blank" rel="noreferrer" className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white font-medium backdrop-blur-md">View Full Image</a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full border-2 border-dashed border-white/10 rounded-2xl bg-black/30 text-gray-500">
                      No screenshot uploaded
                    </div>
                  )}
                </div>
              </div>

              {/* Re-upload section if rejected or pending */}
              {(!isVerified && !isEditingPayment) && (
                <button 
                  onClick={() => setIsEditingPayment(true)}
                  className="mt-6 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-colors flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" /> Update Payment Details
                </button>
              )}

              {isEditingPayment && (
                <form onSubmit={handlePaymentUpdate} className="mt-6 p-6 bg-black/40 border border-white/10 rounded-2xl space-y-4">
                  <h4 className="text-white font-bold mb-4">Update Payment Proof</h4>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">Transaction ID</label>
                    <input 
                      type="text" 
                      required
                      value={newTransactionId}
                      onChange={e => setNewTransactionId(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none"
                      placeholder="Enter new transaction ID"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 block mb-2">New Screenshot</label>
                    <input 
                      type="file" 
                      required
                      accept="image/*"
                      onChange={e => setNewScreenshot(e.target.files?.[0] || null)}
                      className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500/20 file:text-purple-400 hover:file:bg-purple-500/30"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setIsEditingPayment(false)} className="px-4 py-2 rounded-xl text-gray-400 hover:text-white">Cancel</button>
                    <button type="submit" disabled={uploading} className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-colors flex items-center gap-2">
                      {uploading ? 'Uploading...' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>

            {/* Members Card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-400" /> Team Members ({teamData.members?.length || 0})
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teamData.members?.map((member: any, i: number) => (
                  <div key={i} className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-300 font-bold border border-purple-500/20 text-lg">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white font-bold">{member.name}</p>
                      <p className="text-xs text-gray-400">{member.email}</p>
                      <p className="text-xs text-gray-500 mt-1">{member.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Column - Actions & Updates */}
          <div className="space-y-8">
            
            {/* Registration Status */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Registration Status</h3>
              <div className="w-full bg-black/50 rounded-full h-4 mb-2 overflow-hidden border border-white/5">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${isVerified ? 'bg-green-500 w-full' : teamData.registrationStatus === 'completed' ? 'bg-yellow-500 w-2/3' : 'bg-red-500 w-1/3'}`}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 font-medium uppercase tracking-wider">
                <span className={teamData.registrationStatus === 'incomplete' ? 'text-white' : ''}>Incomplete</span>
                <span className={teamData.registrationStatus === 'completed' ? 'text-white' : ''}>Completed</span>
                <span className={isVerified ? 'text-green-400' : ''}>Verified</span>
              </div>
            </motion.div>

            {/* Action Links */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-white mb-4">Important Links</h3>
              
              <button disabled={!isVerified} className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${isVerified ? 'bg-[#25D366]/10 border-[#25D366]/30 hover:bg-[#25D366]/20 text-white' : 'bg-black/30 border-white/5 text-gray-500 cursor-not-allowed'}`}>
                <div className="flex items-center gap-3">
                  <MessageCircle className={`w-5 h-5 ${isVerified ? 'text-[#25D366]' : ''}`} />
                  <span className="font-medium">WhatsApp Group</span>
                </div>
                {!isVerified && <Lock className="w-4 h-4" />}
              </button>

              <button disabled={!isVerified} className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${isVerified ? 'bg-white/10 border-white/20 hover:bg-white/20 text-white' : 'bg-black/30 border-white/5 text-gray-500 cursor-not-allowed'}`}>
                <div className="flex items-center gap-3">
                  <Github className={`w-5 h-5 ${isVerified ? 'text-white' : ''}`} />
                  <span className="font-medium">Submission Repo</span>
                </div>
                {!isVerified && <Lock className="w-4 h-4" />}
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 text-white transition-all">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span className="font-medium">Rulebook</span>
                </div>
              </button>
            </motion.div>

            {/* Live Updates */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex-1">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-yellow-400" /> Live Updates
              </h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {updates.length > 0 ? updates.map((update, i) => (
                  <div key={i} className="p-4 rounded-xl bg-black/30 border border-white/5 relative overflow-hidden">
                    {i === 0 && <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400"></div>}
                    <h4 className="text-white font-bold mb-1">{update.title}</h4>
                    <p className="text-sm text-gray-400 mb-2">{update.description}</p>
                    <span className="text-xs text-gray-500">
                      {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(update.timestamp))}
                    </span>
                  </div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    No updates yet. Stay tuned!
                  </div>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </main>
  );
}
