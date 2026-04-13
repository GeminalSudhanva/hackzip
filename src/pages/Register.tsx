import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Upload, Users, Building, CreditCard } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [teamData, setTeamData] = useState<any>(null);
  
  // Step 1
  const [collegeName, setCollegeName] = useState('');
  const [teamSize, setTeamSize] = useState(1);
  
  // Step 2
  const [members, setMembers] = useState([{ name: '', phone: '', email: '' }]);
  
  // Step 3
  const [paymentChecked, setPaymentChecked] = useState(false);
  const [screenshot, setScreenshot] = useState<File | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
      return;
    }
    
    // Fetch current team data
    fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      if (data.error) throw new Error(data.error);
      setTeamData(data);
      if (data.registrationStatus === 'completed' || data.registrationStatus === 'verified') {
        navigate('/dashboard');
      }
    })
    .catch(() => navigate('/'));
  }, [navigate]);

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/registration/step1', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ collegeName, teamSize })
      });
      if (!res.ok) throw new Error('Failed to save step 1');
      
      // Adjust members array size
      const newMembers = [...members];
      while (newMembers.length < teamSize) newMembers.push({ name: '', phone: '', email: '' });
      while (newMembers.length > teamSize) newMembers.pop();
      setMembers(newMembers);
      
      setStep(2);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/registration/step2', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ members })
      });
      if (!res.ok) throw new Error('Failed to save step 2');
      setStep(3);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStep3 = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentChecked || !screenshot) return;
    
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('screenshot', screenshot);
      
      const res = await fetch('/api/registration/payment', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      if (!res.ok) throw new Error('Failed to save payment');
      setStep(4);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!teamData) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <main className="pt-32 pb-20 min-h-screen relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 -z-10 rounded-full"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-purple-500 to-blue-500 -z-10 rounded-full transition-all duration-500"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
            
            {[1, 2, 3, 4].map(num => (
              <div 
                key={num} 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  step >= num 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
                    : 'bg-black border border-white/20 text-gray-500'
                }`}
              >
                {step > num ? <CheckCircle2 className="w-5 h-5" /> : num}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-400 uppercase tracking-wider px-2">
            <span>Team Details</span>
            <span>Members</span>
            <span>Payment</span>
            <span>Complete</span>
          </div>
        </div>

        {/* Steps Content */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
          
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleStep1}
                className="space-y-8 relative z-10"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-white mb-2">Team Details</h2>
                  <p className="text-gray-400">Let's start with the basics for team <span className="text-purple-400 font-bold">{teamData.teamName}</span></p>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Building className="w-4 h-4 text-purple-400" /> College Name
                  </label>
                  <input 
                    type="text" 
                    required
                    value={collegeName}
                    onChange={e => setCollegeName(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="Enter your college name"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" /> Team Size
                  </label>
                  <div className="grid grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setTeamSize(num)}
                        className={`py-4 rounded-xl font-bold transition-all ${
                          teamSize === num 
                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                            : 'bg-black/50 border border-white/10 text-gray-400 hover:bg-white/5'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 mt-8"
                >
                  {loading ? <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : 'Continue to Members'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleStep2}
                className="space-y-8 relative z-10"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-white mb-2">Team Members</h2>
                  <p className="text-gray-400">Enter details for all {teamSize} members</p>
                </div>

                <div className="space-y-6">
                  {members.map((member, index) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      key={index} 
                      className="p-6 bg-black/30 border border-white/5 rounded-2xl relative"
                    >
                      <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                        {index + 1}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
                          <input 
                            type="text" required
                            value={member.name}
                            onChange={e => {
                              const newMembers = [...members];
                              newMembers[index].name = e.target.value;
                              setMembers(newMembers);
                            }}
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-purple-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Phone Number</label>
                          <input 
                            type="tel" required
                            value={member.phone}
                            onChange={e => {
                              const newMembers = [...members];
                              newMembers[index].phone = e.target.value;
                              setMembers(newMembers);
                            }}
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-purple-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-gray-400 mb-1 block">Email</label>
                          <input 
                            type="email" required
                            value={member.email}
                            onChange={e => {
                              const newMembers = [...members];
                              newMembers[index].email = e.target.value;
                              setMembers(newMembers);
                            }}
                            className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-purple-500 outline-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex gap-4 mt-8">
                  <button type="button" onClick={() => setStep(1)} className="px-6 py-4 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors">Back</button>
                  <button type="submit" disabled={loading} className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    {loading ? <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : 'Continue to Payment'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.form 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleStep3}
                className="space-y-8 relative z-10"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-white mb-2">Payment Verification</h2>
                  <p className="text-gray-400">Scan the QR code to pay the registration fee</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                  <div className="w-64 h-64 bg-white rounded-2xl p-4 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    {/* Placeholder for actual QR code */}
                    <div className="w-full h-full border-4 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 font-bold text-center p-4">
                      Admin QR Code Here<br/><br/>₹{teamSize * 500}
                    </div>
                  </div>

                  <div className="flex-1 space-y-6 w-full">
                    <label className="flex items-center gap-3 p-4 bg-black/30 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition-colors">
                      <input 
                        type="checkbox" 
                        required
                        checked={paymentChecked}
                        onChange={e => setPaymentChecked(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-400 text-purple-600 focus:ring-purple-500 bg-transparent"
                      />
                      <span className="text-gray-300">I have completed the payment of ₹{teamSize * 500}</span>
                    </label>

                    <div className="relative">
                      <input 
                        type="file" 
                        required
                        accept="image/*"
                        onChange={e => setScreenshot(e.target.files?.[0] || null)}
                        className="hidden"
                        id="screenshot-upload"
                      />
                      <label 
                        htmlFor="screenshot-upload"
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${screenshot ? 'border-green-500 bg-green-500/10' : 'border-white/20 hover:border-purple-500 hover:bg-white/5'}`}
                      >
                        {screenshot ? (
                          <>
                            <CheckCircle2 className="w-8 h-8 text-green-400 mb-2" />
                            <span className="text-green-400 font-medium">{screenshot.name}</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                            <span className="text-gray-400">Upload Payment Screenshot</span>
                          </>
                        )}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button type="button" onClick={() => setStep(2)} className="px-6 py-4 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors">Back</button>
                  <button type="submit" disabled={loading || !paymentChecked || !screenshot} className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                    {loading ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : 'Submit Registration'}
                  </button>
                </div>
              </motion.form>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 relative z-10"
              >
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                  <CheckCircle2 className="w-12 h-12 text-green-400" />
                </div>
                <h2 className="text-4xl font-black text-white mb-4">Registration Submitted!</h2>
                <p className="text-gray-400 text-lg max-w-md mx-auto mb-8">
                  Your payment is pending verification. You can track your status in the team dashboard.
                </p>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
                >
                  Go to Dashboard
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
