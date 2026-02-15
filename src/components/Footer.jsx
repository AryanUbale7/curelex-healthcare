import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-dark to-slate-900 pt-20 pb-8 border-t border-slate-800 text-slate-300 font-sans mt-auto relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            {/* 🔹 UPDATED: Box hataya, sirf Logo rakha */}
            <img 
                src="/logo.png" 
                alt="Curelex Logo" 
                className="w-40 md:w-52 h-auto object-contain mb-4" 
            />
            
            <p className="text-slate-400 font-medium leading-relaxed">
              Empowering better health outcomes through secure, intelligent, and seamless digital healthcare solutions.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1"><Facebook size={18}/></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1"><Twitter size={18}/></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1"><Linkedin size={18}/></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all transform hover:-translate-y-1"><Instagram size={18}/></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> Home</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> About Us</Link></li>
              <li><Link to="/#faq" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services/online-consultation" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> Online Consultation</Link></li>
              <li><Link to="/services/digital-prescriptions" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> Digital Prescriptions</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-accent font-medium transition-colors flex items-center gap-2"><ArrowRight size={14}/> Specialist Referrals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-1" size={20}/>
                <span className="text-slate-400 font-medium">123 Healthcare Avenue,<br/>Innovation District, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={20}/>
                <span className="text-slate-400 font-medium">+91 9876543210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={20}/>
                <span className="text-slate-400 font-medium">support@curelex.com</span>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Curelex Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;