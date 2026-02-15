import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Smartphone, Download, Share2, ArrowRight, ShieldCheck } from 'lucide-react';

const DigitalPrescriptions = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-bgLight min-h-screen font-sans">
      
      {/* HERO SECTION */}
      <section className="pt-36 pb-20 px-4 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none"></div>

        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.2 } } }} className="flex-1 space-y-6 z-10">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20">
            <FileText size={16} /> E-Prescription System
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-dark leading-tight">
            Never lose a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Prescription Again.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-slate-600 font-medium max-w-lg leading-relaxed">
            Access legally valid, highly legible digital prescriptions directly from your dashboard. Share them with local pharmacies instantly.
          </motion.p>
          <motion.div variants={fadeUp} className="pt-4">
            <Link to="/register/patient" className="bg-secondary text-white px-8 py-4 rounded-xl font-bold transition-all shadow-button-3d hover:-translate-y-1 inline-flex items-center gap-2">
              Create Free Account <ArrowRight size={20}/>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex-1 w-full relative z-10 flex justify-center">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-secondary rounded-[3rem] transform rotate-6 opacity-20 blur-xl"></div>
            {/* Mockup of a prescription on a phone/tablet */}
            <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl border-8 border-slate-100 relative z-10 h-[500px] flex flex-col">
              <div className="border-b border-slate-100 pb-4 mb-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-dark">Dr. Sarah Jenkins</h4>
                  <p className="text-xs text-slate-400">Cardiologist</p>
                </div>
                <ShieldCheck className="text-accent" size={24}/>
              </div>
              <div className="space-y-4 flex-1">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-secondary text-sm mb-1">Rx: Azithromycin 500mg</p>
                  <p className="text-xs text-slate-500 font-medium">1 tablet daily after food for 5 days</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="font-bold text-secondary text-sm mb-1">Rx: Paracetamol 650mg</p>
                  <p className="text-xs text-slate-500 font-medium">As needed for fever/pain</p>
                </div>
              </div>
              <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm mt-4 flex justify-center items-center gap-2">
                <Download size={16}/> Download PDF
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-24 px-4 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-dark">Smart Pharmacy Integration</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: <Smartphone size={32}/>, title: "Always Accessible", desc: "Stored securely in the cloud, available on your phone 24/7." },
              { icon: <Share2 size={32}/>, title: "1-Click Sharing", desc: "Forward prescriptions directly to your local pharmacy's WhatsApp or Email." },
              { icon: <ShieldCheck size={32}/>, title: "Legally Verified", desc: "Digitally signed by verified doctors, accepted nationwide." }
            ].map((feat, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="p-6">
                <div className="w-20 h-20 mx-auto bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6 shadow-inner">{feat.icon}</div>
                <h3 className="text-2xl font-bold text-dark mb-3">{feat.title}</h3>
                <p className="text-slate-600 font-medium">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default DigitalPrescriptions;