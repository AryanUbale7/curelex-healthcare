import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Video, Clock, Shield, Star, CheckCircle, ArrowRight, Calendar } from 'lucide-react';

const OnlineConsultation = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-bgLight min-h-screen font-sans">
      
      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-4 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.2 } } }} className="flex-1 space-y-6">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 text-blue-300 px-4 py-1.5 rounded-full text-sm font-bold">
              <Video size={16} /> HD Video Consultations
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Skip the waiting room. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">Consult Top Doctors</span> Online.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-400 max-w-lg">
              Experience HIPAA-compliant, crystal-clear video consultations with verified specialists from the comfort of your home.
            </motion.p>
            <motion.div variants={fadeUp} className="pt-4">
              <Link to="/register/patient" className="bg-accent text-dark px-8 py-4 rounded-xl font-bold transition-all shadow-3d hover:-translate-y-1 inline-flex items-center gap-2">
                Book an Appointment <ArrowRight size={20}/>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="flex-1 w-full relative">
            <img src="https://images.unsplash.com/photo-1576091160550-2173ff94031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Doctor Video Call" className="rounded-3xl shadow-2xl border-4 border-slate-800" />
          </motion.div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-dark">Why choose virtual consultations?</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Clock size={32}/>, title: "No Travel Time", desc: "Consult doctors instantly without fighting traffic or sitting in crowded clinics." },
            { icon: <Shield size={32}/>, title: "100% Private", desc: "Your video feeds are never recorded and are secured with end-to-end encryption." },
            { icon: <Star size={32}/>, title: "Top Specialists", desc: "Get second opinions from the country's top 1% medical professionals." }
          ].map((feat, idx) => (
            <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">{feat.icon}</div>
              <h3 className="text-xl font-bold text-dark mb-3">{feat.title}</h3>
              <p className="text-slate-600 font-medium">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-dark text-center mb-12">How it works</h2>
          <div className="space-y-8">
            {[
              { step: 1, icon: <Calendar/>, text: "Choose a specialist and select an available time slot." },
              { step: 2, icon: <Video/>, text: "Click the secure meeting link sent to your email or dashboard." },
              { step: 3, icon: <CheckCircle/>, text: "Get your diagnosis and digital prescription instantly post-call." }
            ].map((item, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="flex items-center gap-6 p-6 bg-bgLight rounded-2xl border border-slate-100">
                <div className="w-14 h-14 shrink-0 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-xl">{item.step}</div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-dark flex items-center gap-2">{item.text}</p>
                </div>
                <div className="hidden md:block text-slate-300">{item.icon}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OnlineConsultation;