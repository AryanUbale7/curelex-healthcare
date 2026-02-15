import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Video, FileText, CalendarClock, Database, Stethoscope, 
  Headset, ArrowRight, CheckCircle, Activity, Sparkles, ShieldCheck
} from 'lucide-react';

const Services = () => {
  // --- ANIMATION VARIANTS ---
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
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

  // --- SERVICES DATA ---
  const servicesData = [
    { 
      icon: <Video size={32} />, 
      title: 'Online Consultation', 
      desc: 'Connect with top-tier doctors from the comfort of your home via our secure, high-definition video call routing system.', 
      color: 'text-secondary', 
      bg: 'bg-secondary/10',
      borderHover: 'hover:border-secondary',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(37,99,235,0.15)]'
    },
    { 
      icon: <FileText size={32} />, 
      title: 'Digital Prescriptions', 
      desc: 'Receive, store, and share your medical prescriptions digitally with pharmacies. Say goodbye to lost paper slips forever.', 
      color: 'text-accent', 
      bg: 'bg-accent/10',
      borderHover: 'hover:border-accent',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(20,184,166,0.15)]'
    },
    { 
      icon: <CalendarClock size={32} />, 
      title: 'Follow-Up Tracking', 
      desc: 'Automated SMS and email reminders paired with intelligent timeline tracking ensure you never miss an upcoming appointment.', 
      color: 'text-primary', 
      bg: 'bg-primary/10',
      borderHover: 'hover:border-primary',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(14,116,144,0.15)]'
    },
    { 
      icon: <Database size={32} />, 
      title: 'Medical Record Vault', 
      desc: 'A centralized, HIPAA-compliant 256-bit encrypted vault for all your lab reports, X-rays, and complete health history.', 
      color: 'text-purple-500', 
      bg: 'bg-purple-500/10',
      borderHover: 'hover:border-purple-500',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(168,85,247,0.15)]'
    },
    { 
      icon: <Stethoscope size={32} />, 
      title: 'Specialist Referrals', 
      desc: 'Get seamless, priority referrals to specialized medical professionals within our thoroughly vetted partner network.', 
      color: 'text-rose-500', 
      bg: 'bg-rose-500/10',
      borderHover: 'hover:border-rose-500',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(244,63,94,0.15)]'
    },
    { 
      icon: <Headset size={32} />, 
      title: '24/7 Health Support', 
      desc: 'Round-the-clock access to our dedicated medical support team for urgent queries, triage, and navigational guidance.', 
      color: 'text-amber-500', 
      bg: 'bg-amber-500/10',
      borderHover: 'hover:border-amber-500',
      shadowHover: 'hover:shadow-[0_10px_40px_rgba(245,158,11,0.15)]'
    }
  ];

  return (
    <div className="bg-bgLight font-sans overflow-hidden relative min-h-screen">
      
      {/* 🔹 BACKGROUND DECORATIONS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-20 right-[-10%] w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none animate-pulse"></div>
      
      {/* 1️⃣ HERO SECTION */}
      <section className="pt-40 pb-20 px-4 max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
          <motion.div variants={fadeUp} className="inline-block bg-white px-5 py-2 rounded-full shadow-sm border border-slate-200 mb-2">
            <span className="text-secondary font-bold text-sm tracking-wide uppercase flex items-center gap-2 justify-center">
              <Sparkles size={16} className="text-accent" /> Our Solutions
            </span>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-extrabold text-dark leading-[1.1] tracking-tight">
            Comprehensive <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              Healthcare Services
            </span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            From virtual consultations to secure medical vaults, explore the suite of services designed to make your digital healthcare journey effortless and secure.
          </motion.p>
        </motion.div>
      </section>

      {/* 2️⃣ PREMIUM SERVICES GRID */}
      <section className="pb-24 px-4 max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
        >
          {servicesData.map((service, idx) => (
            <motion.div 
              key={idx} 
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className={`bg-white p-10 rounded-[2rem] shadow-soft border border-slate-100 transition-all duration-300 ${service.borderHover} ${service.shadowHover} group relative overflow-hidden flex flex-col h-full`}
            >
              {/* Subtle background glow on hover */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${service.bg} rounded-bl-[100px] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className={`w-16 h-16 ${service.bg} ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-dark mb-4">{service.title}</h3>
              <p className="text-slate-600 font-medium leading-relaxed mb-8 flex-grow">
                {service.desc}
              </p>
              
              {/* Hover Interaction Arrow */}
              <div className="mt-auto pt-4 border-t border-slate-50 flex items-center text-sm font-bold text-slate-400 group-hover:text-dark transition-colors">
                <span>Explore Feature</span>
                <ArrowRight size={18} className="ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3️⃣ HOW WE DELIVER CARE (Split Section) */}
      <section className="py-24 px-4 bg-white border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: 3D Floating Image Area */}
          <div className="flex-1 w-full relative">
             <motion.div variants={floatAnimation} animate="animate" className="relative z-10 w-full max-w-md mx-auto">
               <div className="absolute inset-0 bg-primary/10 rounded-full filter blur-3xl transform -translate-y-10"></div>
               {/* Premium 3D Application mockup placeholder */}
               <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Digital Platform" 
                  className="rounded-[2.5rem] shadow-2xl border-[10px] border-white relative z-10" 
                />
                {/* Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }} 
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }} 
                  className="absolute -bottom-6 -right-6 md:-right-10 bg-white p-5 rounded-2xl shadow-xl z-20 border border-slate-100 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center"><ShieldCheck size={24}/></div>
                  <div>
                    <p className="font-extrabold text-dark text-lg">HIPAA</p>
                    <p className="text-sm text-slate-500 font-bold">Compliant</p>
                  </div>
                </motion.div>
             </motion.div>
          </div>

          {/* Right: Text & Checkmarks */}
          <div className="flex-1 space-y-8">
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-dark leading-tight mb-6">
                Technology that cares <br/>for you, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">24/7.</span>
              </h2>
              <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
                We don't just provide software; we provide an ecosystem. HealthSync connects the dots between pharmacies, labs, hospitals, and your personal devices.
              </p>
              
              <ul className="space-y-5">
                {[
                  "Instant synchronization across all your devices.",
                  "Bank-level security for your personal medical data.",
                  "Priority routing for emergency online consultations.",
                  "Smart AI alerts for conflicting medications."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="mt-1 bg-secondary/10 p-1 rounded-full text-secondary"><CheckCircle size={18}/></div>
                    <span className="text-slate-700 font-bold text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
        </div>
      </section>

      {/* 4️⃣ CALL TO ACTION */}
      <section className="py-20 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          className="max-w-5xl mx-auto bg-gradient-to-br from-primary via-secondary to-dark rounded-[3rem] p-12 md:p-16 text-center shadow-3xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <Activity className="absolute -bottom-10 -right-10 text-white/5 transform rotate-12" size={250} />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Ready to experience modern healthcare?</h2>
            <p className="text-blue-100 mb-10 max-w-2xl mx-auto text-lg md:text-xl font-medium">
              Join thousands of patients who have already upgraded their healthcare experience. Registration is quick, free, and secure.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register/patient" className="inline-flex justify-center items-center gap-2 bg-white text-secondary px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Register as Patient <ArrowRight size={20} />
              </Link>
              <Link to="/register/doctor" className="inline-flex justify-center items-center gap-2 bg-secondary/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-secondary/40 transition-colors">
                Join as Doctor
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Services;