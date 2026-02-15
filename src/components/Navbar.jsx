import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Menu, X, Phone, Mail, Facebook, Twitter, Instagram, ChevronDown, Sparkles, ShieldCheck } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const isActive = (path) => location.pathname === path ? 'text-primary font-extrabold' : 'text-slate-600 hover:text-primary font-bold transition-colors';

  return (
    <div className="fixed w-full z-50 transition-all duration-300">
      
      {/* 🔹 ANNOUNCEMENT BAR (Updated Colors for Contrast) */}
      <div className={`bg-primary text-white overflow-hidden transition-all duration-500 ease-in-out flex items-center ${scrolled ? 'h-0 opacity-0' : 'h-10 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center text-xs md:text-sm font-medium">
          <div className="flex items-center gap-2 relative overflow-hidden group">
            <Sparkles size={16} className="text-secondary animate-pulse" />
            <span className="relative z-10">Now launching AI-powered follow-up tracking system</span>
            <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite] -skew-x-12"></div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone size={14} className="text-secondary"/> +91 9876543210</span>
            <span className="flex items-center gap-1.5"><Mail size={14} className="text-secondary"/> support@curelex.com</span>
            <div className="flex items-center gap-3 border-l border-white/20 pl-4">
              <a href="#" className="hover:text-secondary transition-colors"><Facebook size={14}/></a>
              <a href="#" className="hover:text-secondary transition-colors"><Twitter size={14}/></a>
              <a href="#" className="hover:text-secondary transition-colors"><Instagram size={14}/></a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-soft border-b border-slate-200 h-20' : 'bg-transparent h-24'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex justify-between items-center">
          
          <Link to="/" className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Curelex Logo" 
              className="w-40 md:w-48 lg:w-56 h-auto object-contain transform hover:scale-105 transition-transform drop-shadow-sm" 
            />
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/about" className={isActive('/about')}>About</Link>
            
            <div className="relative group">
              <button className={`flex items-center gap-1 ${location.pathname.includes('/services') ? 'text-primary font-extrabold' : 'text-slate-600 font-bold'} py-8`}>
                Services <ChevronDown size={16} className="group-hover:rotate-180 transition-transform duration-300"/>
              </button>
              
              <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-64 bg-white shadow-2xl rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:top-[90%] transition-all duration-300 border border-slate-100 flex flex-col overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Core Services</div>
                <Link to="/services/online-consultation" onClick={closeMenu} className="px-5 py-3 hover:bg-slate-50 text-slate-700 hover:text-primary font-bold border-b border-slate-50 transition-colors flex items-center gap-3">
                  <Activity size={16} className="text-secondary"/> Online Consultation
                </Link>
                <Link to="/services/digital-prescriptions" onClick={closeMenu} className="px-5 py-3 hover:bg-slate-50 text-slate-700 hover:text-primary font-bold border-b border-slate-50 transition-colors flex items-center gap-3">
                  <ShieldCheck size={16} className="text-accent"/> Digital Prescriptions
                </Link>
                <Link to="/services" onClick={closeMenu} className="px-5 py-3 hover:bg-slate-50 text-slate-700 hover:text-primary font-bold transition-colors flex items-center gap-3 text-sm">
                  <span className="text-secondary hover:underline">View All Services &rarr;</span>
                </Link>
              </div>
            </div>

            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            
            {/* 🔹 UPDATED LOGIN BUTTON: Gradient matching the logo */}
            <Link to="/login" className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-xl font-bold transition-all shadow-button-3d hover:shadow-button-3d-hover hover:-translate-y-1">
              Login
            </Link>
          </div>

          <button className="md:hidden text-dark p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white shadow-2xl border-t border-slate-100 overflow-hidden">
              <div className="flex flex-col p-6 space-y-4">
                <Link to="/" onClick={closeMenu} className={isActive('/')}>Home</Link>
                <Link to="/about" onClick={closeMenu} className={isActive('/about')}>About</Link>
                
                <div className="pl-4 border-l-2 border-slate-100 space-y-3 py-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Services</p>
                  <Link to="/services/online-consultation" onClick={closeMenu} className="block text-slate-600 font-bold hover:text-primary">Online Consultation</Link>
                  <Link to="/services/digital-prescriptions" onClick={closeMenu} className="block text-slate-600 font-bold hover:text-primary">Digital Prescriptions</Link>
                  <Link to="/services" onClick={closeMenu} className="block text-secondary font-bold">View All Services &rarr;</Link>
                </div>

                <Link to="/contact" onClick={closeMenu} className={isActive('/contact')}>Contact</Link>
                <div className="pt-4 border-t border-slate-100">
                  <Link to="/login" onClick={closeMenu} className="block w-full bg-gradient-to-r from-primary to-secondary text-white px-4 py-3 rounded-xl text-center font-bold shadow-md">Login</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;