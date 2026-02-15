import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Activity, ShieldCheck, ArrowLeft } from 'lucide-react';

const PatientSignin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    localStorage.setItem('token', 'curelex-auth-token-123');
    setIsLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bgLight flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* 🔹 BACK TO HOME BUTTON */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 z-50 flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-all group bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform"/>
        Back to Home
      </Link>

      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10 border border-slate-100">
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          <Link to="/" className="mb-8 inline-block">
            <img src="/logo.png" alt="Curelex Logo" className="w-36 md:w-48 h-auto object-contain" />
          </Link>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h2 className="text-2xl md:text-3xl font-extrabold text-dark mb-2 tracking-tight">Welcome Back 👋</h2>
            <p className="text-slate-500 font-medium mb-8 text-sm md:text-base">Sign in to access your medical records and track your follow-ups.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5 relative">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email ID</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="patient@example.com" className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium text-dark text-sm" />
                </div>
              </div>
              <div className="space-y-1.5 relative">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                  <Link to="/forgot-password" size={18} className="text-xs font-bold text-primary hover:text-secondary transition-colors">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-medium text-dark text-sm" />
                </div>
              </div>
              <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-bold text-base hover:shadow-[0_8px_25px_rgba(29,78,216,0.3)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70">
                {isLoading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : <>Sign In <ArrowRight size={18}/></>}
              </button>
            </form>
            <p className="mt-8 text-center text-slate-500 font-medium text-sm">
              New to Curelex? <Link to="/register/patient" className="text-primary font-bold hover:underline">Create Account</Link>
            </p>
          </motion.div>
        </div>

        <div className="hidden md:flex flex-1 bg-gradient-to-br from-primary via-secondary to-dark p-10 text-white flex-col justify-between relative overflow-hidden border-l border-white/10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <ShieldCheck className="absolute -bottom-10 -right-10 text-white/10 transform -rotate-12" size={250} />
          <div className="relative z-10">
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl inline-block mb-6 border border-white/20"><Activity size={28} className="text-white"/></div>
            <h3 className="text-3xl font-extrabold mb-3 leading-tight tracking-tight">Your Health,<br/>In Your Hands.</h3>
            <p className="text-blue-100 font-medium text-base leading-relaxed opacity-90">Securely access your prescriptions and consult top doctors instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientSignin;