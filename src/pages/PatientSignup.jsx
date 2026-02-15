import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, AlertCircle, Hash, Lock, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

const PatientSignup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', age: '', gender: '', mobile: '', email: '', 
    address: '', emergencyContact: '', aadhaar: '', password: '', confirmPassword: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setIsLoading(true);
    
    // TASK 4: Email Rendering & Backend API Trigger Mock
    console.log("Triggering Backend API to send Registration Email to Company...", formData);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Fake network request
    
    setIsLoading(false);
    navigate('/login'); // Redirect to login after successful registration
  };

  return (
    <div className="min-h-screen bg-bgLight py-10 px-4 relative flex items-center justify-center font-sans overflow-hidden">
      
      {/* 🔹 BACK TO HOME BUTTON (Floating Top-Left) */}
      <Link 
        to="/" 
        className="fixed top-6 left-6 z-50 flex items-center gap-2 text-slate-500 font-bold hover:text-primary transition-all group bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform"/>
        Back to Home
      </Link>

      {/* Background Abstract Shapes */}
      <div className="absolute top-[-5%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }} 
        className="max-w-4xl w-full bg-white rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden relative z-10"
      >
        
        {/* 🔹 SLEEK HEADER SECTION */}
        <div className="bg-gradient-to-r from-primary to-secondary p-8 text-white flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          {/* Logo Container - Made sleek and compact */}
          <Link to="/" className="relative z-10 mb-4 inline-block bg-white px-5 py-2.5 rounded-2xl shadow-md hover:scale-105 transition-transform">
            <img src="/logo.png" alt="Curelex" className="w-36 md:w-48 h-auto object-contain" />
          </Link>
          
          <h2 className="text-2xl md:text-3xl font-extrabold relative z-10">Patient Registration</h2>
          <p className="text-blue-100 font-medium mt-1.5 text-sm md:text-base relative z-10 opacity-90">Create your secure digital healthcare profile today.</p>
        </div>

        {/* 🔹 FORM SECTION (Compact Grid) */}
        <div className="p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Row 1: Name, Age, Gender */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-1.5 md:col-span-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="text" name="fullName" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="John Doe"/>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Age</label>
                <input type="number" name="age" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="Years"/>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Gender</label>
                <select name="gender" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all appearance-none">
                  <option value="">Select...</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Row 2: Mobile, Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="tel" name="mobile" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="+91 00000 00000"/>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email ID</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="email" name="email" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="patient@example.com"/>
                </div>
              </div>
            </div>

            {/* Row 3: Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Address</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3 text-slate-400" size={16}/>
                <textarea name="address" onChange={handleChange} required rows="2" className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all resize-none" placeholder="123 Street, City, State, ZIP"></textarea>
              </div>
            </div>

            {/* Row 4: Emergency Contact, Aadhaar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Emergency Contact</label>
                <div className="relative">
                  <AlertCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="tel" name="emergencyContact" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="Family member's number"/>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Aadhaar Number</label>
                <div className="relative">
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="text" name="aadhaar" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all tracking-widest" placeholder="0000 0000 0000"/>
                </div>
              </div>
            </div>

            {/* Row 5: Passwords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-100">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Create Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="password" name="password" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="••••••••"/>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
                  <input type="password" name="confirmPassword" onChange={handleChange} required className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium transition-all" placeholder="••••••••"/>
                </div>
              </div>
            </div>

            {/* Terms and Submit */}
            <div className="pt-4">
              <div className="flex items-start gap-3 mb-5">
                <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18}/>
                <p className="text-xs text-slate-500 font-medium">By registering, you agree to our <span className="text-primary font-bold cursor-pointer hover:underline">Terms of Service</span> and consent to data processing for medical follow-ups.</p>
              </div>
              
              <button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3.5 rounded-xl font-bold text-base hover:shadow-[0_8px_25px_rgba(29,78,216,0.3)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0 disabled:shadow-none">
                {isLoading ? <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> : <>Complete Registration <ArrowRight size={18}/></>}
              </button>
            </div>
            
            <p className="text-center text-slate-500 font-medium text-sm mt-3">
              Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
            </p>

          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default PatientSignup;