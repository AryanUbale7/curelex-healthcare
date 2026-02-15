import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, ArrowLeft, ShieldCheck, KeyRound, CheckCircle2 } from 'lucide-react';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: Email, 2: Reset Password, 3: Success
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock API
    setIsLoading(false);
    setStep(2);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Mock API
    setIsLoading(false);
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-bgLight flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 border border-slate-100 relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <img src="/logo.png" alt="Curelex" className="w-36 h-auto mx-auto" />
          </Link>
          
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-extrabold text-dark mb-2">Forgot Password?</h2>
                <p className="text-slate-500 font-medium text-sm">No worries, it happens. Enter your email to reset your account access.</p>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-2xl font-extrabold text-dark mb-2">Set New Password</h2>
                <p className="text-slate-500 font-medium text-sm">Almost there! Create a strong password that you haven't used before.</p>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="w-20 h-20 bg-teal-50 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-2xl font-extrabold text-dark mb-2">Password Reset!</h2>
                <p className="text-slate-500 font-medium text-sm">Your password has been successfully updated. You can now login safely.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {step === 1 && (
          <form onSubmit={handleSubmitEmail} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                <input type="email" required placeholder="patient@example.com" className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-xl focus:border-primary outline-none text-sm font-medium transition-all" />
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
              {isLoading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : <>Send Reset Link <ArrowRight size={18}/></>}
            </button>
            <Link to="/login" className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors">
              <ArrowLeft size={16}/> Back to Login
            </Link>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">New Password</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                <input type="password" required placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-xl focus:border-primary outline-none text-sm font-medium transition-all" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                <input type="password" required placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 pl-12 pr-4 py-3.5 rounded-xl focus:border-primary outline-none text-sm font-medium transition-all" />
              </div>
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
              {isLoading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : <>Reset Password <ShieldCheck size={18}/></>}
            </button>
          </form>
        )}

        {step === 3 && (
          <Link to="/login" className="w-full bg-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl mt-4">
            Proceed to Login <ArrowRight size={18}/>
          </Link>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;