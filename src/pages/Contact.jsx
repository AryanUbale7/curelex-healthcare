import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Send, Facebook, Twitter, Linkedin, Instagram, 
  ChevronDown, MessageCircle, X, Activity, HeartPulse, Building2, HelpCircle
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // --- ANIMATION VARIANTS ---
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const floatAnimation = {
    animate: {
      y: [0, -15, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    }
  };

  // --- FORM HANDLING ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Network Request
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    // Reset success after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  // --- FAQS DATA ---
  const faqs = [
    { q: "How long does registration approval take?", a: "Patient registration is instant. Doctor verification usually takes 24-48 hours as our team verifies medical licenses." },
    { q: "Is patient data secure?", a: "Yes, we use 256-bit HIPAA-compliant encryption. Your medical records are only accessible to you and your authorized doctors." },
    { q: "Can doctors update prescriptions online?", a: "Absolutely. Verified doctors have access to a digital prescription pad that instantly syncs with the patient's dashboard." },
    { q: "Who can I contact for urgent technical issues?", a: "You can use the 'Technical Issue' subject in the form above or call our 24/7 technical support hotline directly." }
  ];

  return (
    <div className="bg-bgLight font-sans min-h-screen relative overflow-hidden">
      
      {/* 🔹 FLOATING BACKGROUND SHAPES & PARTICLES */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 to-accent/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* 1️⃣ HERO SECTION (With Animated Heartbeat SVG) */}
      <section className="pt-40 pb-20 px-4 text-center relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Animated Heartbeat SVG Line */}
          <div className="flex justify-center mb-6 opacity-30">
            <svg width="200" height="40" viewBox="0 0 200 40" className="text-primary stroke-current">
              <motion.path 
                d="M 0 20 L 50 20 L 60 5 L 75 35 L 90 20 L 200 20" 
                fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </div>
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-4">
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-dark tracking-tight">
              Get in Touch With Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Healthcare Team</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              We are here to assist you with any queries regarding patient registration, doctor onboarding, or technical support.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 2️⃣ MAIN CONTACT SECTION (Split Layout) */}
      <section className="pb-24 px-4 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Contact Form (Glass Card) */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex-1 w-full relative">
            {/* Glassmorphism Container */}
            <div className="bg-white/70 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white relative overflow-hidden">
              
              {/* Success State Overlay (Simulating Lottie) */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-white/95 backdrop-blur-md z-20 flex flex-col items-center justify-center text-center p-8">
                    {/* SVG Checkmark Animation */}
                    <motion.svg className="w-24 h-24 text-accent mb-6" viewBox="0 0 50 50">
                      <motion.circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
                      <motion.path d="M15 25 L22 32 L35 15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }} />
                    </motion.svg>
                    <h3 className="text-2xl font-extrabold text-dark mb-2">Message Sent!</h3>
                    <p className="text-slate-600 font-medium">Our healthcare support team will get back to you shortly.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="text-2xl font-extrabold text-dark mb-6">Send us a message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" className="w-full bg-bgLight border border-slate-200 px-4 py-3.5 rounded-xl outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-dark placeholder:text-slate-400" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" className="w-full bg-bgLight border border-slate-200 px-4 py-3.5 rounded-xl outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-dark placeholder:text-slate-400" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <div className="relative">
                    <select name="subject" value={formData.subject} onChange={handleChange} required className="w-full bg-bgLight border border-slate-200 px-4 py-3.5 rounded-xl outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-dark appearance-none cursor-pointer">
                      <option value="" disabled>Select a topic...</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Patient Support">Patient Support</option>
                      <option value="Doctor Registration">Doctor Registration</option>
                      <option value="Technical Issue">Technical Issue</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="How can we help you?" rows="4" className="w-full bg-bgLight border border-slate-200 px-4 py-3.5 rounded-xl outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-medium text-dark placeholder:text-slate-400 resize-none"></textarea>
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-bold text-lg hover:shadow-[0_8px_25px_rgba(37,99,235,0.3)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:hover:translate-y-0 disabled:shadow-none">
                  {isSubmitting ? (
                    <><span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span> Sending...</>
                  ) : (
                    <>Send Message <Send size={20} /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* RIGHT: 3D Healthcare Illustration */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex-1 w-full relative h-[500px] flex items-center justify-center">
            <motion.div variants={floatAnimation} animate="animate" className="relative z-10 w-full h-full flex justify-center items-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent to-secondary rounded-full transform rotate-12 opacity-10 blur-3xl"></div>
              
              {/* 3D Visual Placeholder (As per request) */}
              <div className="relative group">
                <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="3D Support Doctor" className="rounded-[3rem] shadow-2xl border-8 border-white object-cover w-[350px] h-[450px]" />
                
                {/* Floating Chat Bubbles */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-8 top-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="bg-primary/10 text-primary p-2 rounded-lg"><HelpCircle size={24}/></div>
                  <p className="font-bold text-dark text-sm">Need help?</p>
                </motion.div>
                
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -right-8 bottom-32 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="bg-accent/10 text-accent p-2 rounded-lg"><Activity size={24}/></div>
                  <p className="font-bold text-dark text-sm">Online 24/7</p>
                </motion.div>
              </div>

            </motion.div>
          </motion.div>
          
        </div>
      </section>

      {/* 3️⃣ COMPANY INFORMATION SECTION */}
      <section className="py-16 px-4 max-w-7xl mx-auto border-t border-slate-100">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <MapPin size={32}/>, title: "Headquarters", text1: "123 Healthcare Avenue", text2: "Innovation District, Prayagraj, India", color: "text-primary", bg: "bg-primary/10" },
            { icon: <Phone size={32}/>, title: "Call Us", text1: "+91 9876543210", text2: "Available 24/7 Support", color: "text-secondary", bg: "bg-secondary/10" },
            { icon: <Mail size={32}/>, title: "Email Us", text1: "support@healthsync.com", text2: "contact@healthsync.com", color: "text-accent", bg: "bg-accent/10" }
          ].map((info, idx) => (
            <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
              <div className={`w-16 h-16 mx-auto ${info.bg} ${info.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner`}>
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{info.title}</h3>
              <p className="text-slate-600 font-medium">{info.text1}<br/>{info.text2}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4️⃣ GOOGLE MAPS SECTION */}
      <section className="py-10 px-4 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-dark">Our Headquarters Location</h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full h-[400px] bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group relative">
          <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-700 pointer-events-none z-10"></div>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1698245512411!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" className="grayscale group-hover:grayscale-0 transition-all duration-700 relative z-0"></iframe>
        </motion.div>
      </section>

      {/* 6️⃣ FAQ QUICK HELP SECTION */}
      <section className="py-20 px-4 max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-dark">Quick Help</h2>
          <p className="text-slate-500 font-medium mt-2">Answers to common support queries.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
              <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="w-full flex justify-between items-center p-6 text-left focus:outline-none">
                <span className="font-bold text-dark text-lg">{faq.q}</span>
                <ChevronDown className={`text-slate-400 transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-primary' : ''}`} />
              </button>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-6 text-slate-600 font-medium leading-relaxed">
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5️⃣ SOCIAL MEDIA SECTION */}
      <section className="py-12 px-4 text-center">
        <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-8">Connect With Us</h3>
        <div className="flex justify-center gap-6">
          <a href="#" className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:scale-110 transition-all shadow-md"><Linkedin size={24}/></a>
          <a href="#" className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-dark hover:text-white hover:border-dark hover:scale-110 transition-all shadow-md">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="w-6 h-6"><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.96H5.078z"></path></g></svg>
          </a>
          <a href="#" className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:scale-110 transition-all shadow-md"><Instagram size={24}/></a>
          <a href="#" className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:bg-[#1877f2] hover:text-white hover:border-[#1877f2] hover:scale-110 transition-all shadow-md"><Facebook size={24}/></a>
        </div>
      </section>

      {/* 7️⃣ CALL TO ACTION SECTION */}
      <section className="py-20 px-4 mb-10">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-5xl mx-auto bg-gradient-to-r from-accent to-primary rounded-[3rem] p-12 md:p-16 text-center shadow-[0_20px_50px_rgba(20,184,166,0.3)] relative overflow-hidden">
          <HeartPulse className="absolute -left-10 -bottom-10 text-white/10" size={200}/>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Need Immediate Assistance?</h2>
            <p className="text-blue-50 mb-10 max-w-xl mx-auto text-lg font-medium">Our medical support team is available around the clock to assist you with critical queries.</p>
            <button className="bg-white text-primary px-10 py-5 rounded-2xl font-extrabold text-xl hover:bg-slate-50 transition-colors shadow-xl flex items-center justify-center gap-3 mx-auto animate-pulse">
              <Phone size={24} className="fill-primary"/> Call Support Now
            </button>
          </div>
        </motion.div>
      </section>

      {/* 🔥 LIVE CHAT UI MOCK (Premium Add-on) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="bg-white w-80 rounded-[2rem] shadow-2xl border border-slate-100 mb-4 overflow-hidden flex flex-col">
              <div className="bg-gradient-to-r from-primary to-secondary p-5 text-white flex justify-between items-center">
                <div><h4 className="font-bold">HealthSync Support</h4><p className="text-xs text-blue-100">Usually replies in 2 mins</p></div>
                <button onClick={() => setIsChatOpen(false)} className="text-white/80 hover:text-white"><X size={20}/></button>
              </div>
              <div className="p-6 h-64 bg-slate-50 flex flex-col gap-4 overflow-y-auto">
                <div className="flex gap-3 max-w-[85%]">
                  <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center text-white"><Activity size={14}/></div>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 text-sm font-medium text-slate-600">Hello! How can we assist you today? 👋</div>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-slate-100">
                <input type="text" placeholder="Type your message..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-primary text-sm font-medium" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <button onClick={() => setIsChatOpen(!isChatOpen)} className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-110 ${isChatOpen ? 'bg-rose-500' : 'bg-primary'}`}>
          {isChatOpen ? <X size={28}/> : <MessageCircle size={28}/>}
        </button>
      </div>

    </div>
  );
};

export default Contact;