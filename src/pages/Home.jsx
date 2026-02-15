import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Activity, ShieldCheck, CheckCircle, CalendarCheck, ArrowRight, 
  Pill, Stethoscope, Users, Star, ChevronDown, Mail, Smartphone, 
  BrainCircuit, Hospital, Database
} from 'lucide-react';

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  // --- ANIMATION VARIANTS ---
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const floating3D = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, -2, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    }
  };

  // --- DATA ARRAYS ---
  const features = [
    { icon: <ShieldCheck size={28}/>, title: "End-to-End Encryption", desc: "Military-grade 256-bit encryption for all your health data." },
    { icon: <Database size={28}/>, title: "Cloud Medical Records", desc: "Access your X-rays, prescriptions, and reports anywhere, anytime." },
    { icon: <CalendarCheck size={28}/>, title: "Smart Follow-up Alerts", desc: "Automated SMS and email reminders for your upcoming appointments." },
    { icon: <Smartphone size={28}/>, title: "Mobile Friendly UI", desc: "A seamless experience across desktops, tablets, and smartphones." },
    { icon: <BrainCircuit size={28}/>, title: "AI Symptom Tracking", desc: "Intelligent analytics to track your health progress over time." },
    { icon: <Hospital size={28}/>, title: "Multi-Hospital Integration", desc: "Connected with top-tier hospitals for instant emergency transfers." }
  ];

  const faqs = [
    { q: "Is my patient data secure?", a: "Absolutely. We use HIPAA-compliant servers and end-to-end encryption to ensure your medical records." },
    { q: "Are the doctors verified?", a: "Yes. Every doctor goes through a rigorous 4-step verification process including Medical Council license checks." },
    { q: "How do digital follow-ups work?", a: "After your consultation, our system automatically generates a timeline and sends check-up notifications." },
    { q: "Is registration free?", a: "Yes, creating a patient profile and storing your medical records is completely free. You only pay for doctor consultations." }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div className="bg-bgLight font-sans overflow-hidden selection:bg-accent selection:text-white">
      
     {/* 🔹 HERO SECTION WITH FUTURISTIC 3D HEART AI */}
      <section className="pt-32 pb-20 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative min-h-[90vh]">
        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-pulse"></div>
        <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-70"></div>

        <motion.div className="flex-1 space-y-8 text-center lg:text-left relative z-10" initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={fadeUp} className="inline-block bg-white/50 backdrop-blur-sm px-5 py-2 rounded-full shadow-sm border border-slate-200 mb-2">
            <span className="text-primary font-bold text-sm tracking-wide uppercase flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-accent rounded-full animate-ping relative"><span className="absolute inset-0 bg-accent rounded-full"></span></span> 
              The Future of Digital Healthcare
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-extrabold text-dark leading-[1.1] tracking-tight">
            Healthcare is Now <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              Intelligent & Seamless
            </span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Connecting patients and doctors with secure, intelligent, and seamless digital solutions. Experience medical care without the waiting room.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <Link to="/register/patient" className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl font-bold transition-all shadow-3d hover:shadow-button-3d-hover hover:-translate-y-1 flex items-center justify-center gap-2">
              Get Started <ArrowRight size={20}/>
            </Link>
            <Link to="/services" className="bg-white text-dark border border-slate-200 px-8 py-4 rounded-xl font-bold transition-all hover:border-secondary hover:text-secondary shadow-sm flex items-center justify-center gap-2 hover:-translate-y-1">
              Explore Services
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 text-sm font-bold text-slate-600">
            <span className="flex items-center gap-2"><CheckCircle className="text-accent" size={18}/> Secure</span>
            <span className="flex items-center gap-2"><CheckCircle className="text-accent" size={18}/> Verified Doctors</span>
            <span className="flex items-center gap-2"><CheckCircle className="text-accent" size={18}/> Real-Time Follow-ups</span>
          </motion.div>
        </motion.div>

        {/* 📸 HERO IMAGE AREA (Futuristic 3D Heart AI Visual) */}
        <div className="flex-1 w-full relative z-10 h-[550px] flex justify-center items-center mt-10 lg:mt-0">
          <motion.div variants={floating3D} animate="animate" className="relative w-full max-w-[550px] aspect-video">
            
            {/* 🔹 Background Glow Effect (Curelex Theme) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-[3rem] transform -rotate-3 opacity-40 blur-3xl animate-pulse"></div>
            
            {/* 🔹 IMAGE CONTAINER */}
            <div className="relative z-10 w-full h-full bg-white/10 backdrop-blur-sm rounded-[3rem] border-4 border-white/30 shadow-2xl overflow-hidden group">
              <img 
                src="/hero-heart.png" 
                alt="Curelex Futuristic Heart AI" 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                onError={(e) => {
                   e.target.src = "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                }}
              />
              
              {/* 🔹 Glassy Overlay Card (Bottom Info) */}
              <div className="absolute bottom-6 left-6 right-6 bg-dark/60 backdrop-blur-lg p-5 rounded-2xl border border-white/10 shadow-xl">
                <div className="flex items-center justify-between">
                   <div>
                      <p className="text-secondary font-bold text-xs uppercase tracking-widest mb-1 font-heading">Curelex AI Engine</p>
                      <h3 className="text-white font-extrabold text-xl tracking-tight">Real-time Biometrics</h3>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping relative">
                        <div className="absolute inset-0 bg-green-500 rounded-full opacity-75"></div>
                      </div>
                      <span className="text-white font-bold text-xs tracking-widest uppercase">Live Scan</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 🔹 Floating Decorative Badge */}
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-2xl z-20 border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <Activity size={20} />
                 </div>
                 <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Precision</p>
                    <p className="text-sm font-extrabold text-dark tracking-tight">99.9% Acc.</p>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4️⃣ TRUST INDICATORS */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
          {[
            { number: "10K+", label: "Registered Patients" },
            { number: "500+", label: "Verified Doctors" },
            { number: "98%", label: "Satisfaction Rate" },
            { number: "24/7", label: "Active Support" }
          ].map((stat, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="text-center">
              <h3 className="text-4xl lg:text-5xl font-extrabold text-primary mb-2">{stat.number}</h3>
              <p className="text-slate-500 font-bold uppercase tracking-wider text-xs lg:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5️⃣ HOW IT WORKS */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-dark mb-4">Your Health Journey Simplified</h2>
          <p className="text-slate-500 font-medium text-lg">Three simple steps to access premium healthcare.</p>
        </div>
        
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-10 lg:gap-0">
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-1 bg-slate-100 -z-10 transform -translate-y-1/2">
             <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }} className="h-full bg-gradient-to-r from-primary to-accent"></motion.div>
          </div>

          {[
            { step: "01", icon: <Users size={32}/>, title: "📝 Register", desc: "Create your secure patient profile in minutes." },
            { step: "02", icon: <Stethoscope size={32}/>, title: "👨‍⚕️ Connect", desc: "Consult with verified specialist doctors." },
            { step: "03", icon: <Activity size={32}/>, title: "📊 Track", desc: "Manage prescriptions and timeline follow-ups." }
          ].map((item, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 }} className="bg-white w-full md:w-72 p-8 rounded-[2rem] shadow-soft border border-slate-100 text-center relative group hover:-translate-y-2 transition-transform">
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-dark text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">STEP {item.step}</div>
              <div className="w-20 h-20 mx-auto bg-bgLight rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform shadow-inner border border-slate-200">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{item.title}</h3>
              <p className="text-slate-500 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6️⃣ CORE FEATURES */}
      <section className="py-24 px-4 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
             <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block font-heading">Capabilities</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">Everything You Need. Built In.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} 
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-[2rem] border border-slate-700 hover:border-secondary hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all duration-300 group hover:-translate-y-2">
                <div className="w-14 h-14 bg-slate-700/50 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-dark transition-colors">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9️⃣ PARTNER / SUPPORTED BY */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Proudly Supported By</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {['IIIT Allahabad', 'Startup Cell United University', 'Asian Institute of Technology'].map((partner, index) => (
              <div key={index} className="text-lg md:text-2xl font-extrabold text-slate-300 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 hover:text-primary transition-all duration-500 cursor-default">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔟 FAQ SECTION */}
      <section className="py-24 px-4 max-w-3xl mx-auto" id="faq">
        <h2 className="text-4xl font-extrabold text-dark text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-slate-200 rounded-2xl bg-white overflow-hidden">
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

      {/* 1️⃣1️⃣ CALL TO ACTION */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-primary via-secondary to-dark rounded-[3.5rem] p-12 md:p-24 text-center shadow-3xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter">Join 10,000+ Patients Today</h2>
            <p className="text-blue-100 mb-12 max-w-2xl mx-auto text-xl font-medium opacity-90">Experience the future of healthcare. Your records, prescriptions, and doctors in one secure environment.</p>
            <Link to="/register/patient" className="inline-flex items-center gap-3 bg-white text-primary px-12 py-5 rounded-2xl font-extrabold text-2xl hover:scale-105 transition-transform shadow-xl">
              Register Now <ArrowRight size={28} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;