import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Pill, CalendarClock, Thermometer, Clock, CheckCircle2, ChevronRight, Download, FileText } from 'lucide-react';

const PatientDashboard = () => {
  const [patientName] = useState("Aryan");

  // Animation Variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div 
      className="max-w-6xl mx-auto space-y-8 pb-10"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      
      {/* 🔹 1. TOP GREETING CARD (Premium Dark Gradient) */}
      <motion.div variants={fadeUp} className="bg-gradient-to-r from-dark via-slate-800 to-slate-900 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full filter blur-[80px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full filter blur-[80px] -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
        
        <div className="relative z-10">
          <p className="text-accent font-bold tracking-widest text-xs uppercase mb-2">Patient Dashboard</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
            Hello, {patientName} 👋
          </h1>
          <p className="text-slate-300 font-medium text-lg">
            Your health profile is looking great today.
          </p>
        </div>
        
        <div className="relative z-10 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="bg-accent/20 p-3 rounded-xl text-accent"><Activity size={24}/></div>
          <div>
            <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Overall Status</p>
            <p className="text-white font-extrabold text-lg">Stable & Healthy</p>
          </div>
        </div>
      </motion.div>

      {/* 🔹 2. QUICK STATS / CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Symptom Card */}
        <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 hover:shadow-xl hover:border-rose-100 transition-all duration-300 group flex flex-col h-full">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform shadow-inner">
              <Thermometer size={28} />
            </div>
            <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">Active</span>
          </div>
          <h3 className="text-slate-500 font-bold mb-2">Current Symptoms</h3>
          <div className="flex flex-wrap gap-2 mt-auto">
             <span className="bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold border border-slate-200">Mild Fever</span>
             <span className="bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold border border-slate-200">Fatigue</span>
          </div>
        </motion.div>

        {/* Prescription Card */}
        <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 hover:shadow-xl hover:border-secondary/30 transition-all duration-300 group flex flex-col h-full">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-secondary group-hover:scale-110 transition-transform shadow-inner">
              <Pill size={28} />
            </div>
            <span className="bg-blue-100 text-secondary px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">Ongoing</span>
          </div>
          <h3 className="text-slate-500 font-bold mb-4">Active Prescriptions</h3>
          <div className="space-y-3 mt-auto">
             <div className="flex justify-between items-center bg-bgLight p-3.5 rounded-xl border border-slate-100">
               <span className="font-bold text-dark text-sm">Azithromycin 500mg</span>
               <span className="text-xs font-extrabold text-secondary bg-blue-50 px-2 py-1 rounded-md">1x Day</span>
             </div>
             <div className="flex justify-between items-center bg-bgLight p-3.5 rounded-xl border border-slate-100">
               <span className="font-bold text-dark text-sm">Paracetamol 650mg</span>
               <span className="text-xs font-extrabold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">SOS</span>
             </div>
          </div>
        </motion.div>

        {/* Follow-up Status Card */}
        <motion.div variants={fadeUp} className="bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300 group flex flex-col h-full">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform shadow-inner">
              <CalendarClock size={28} />
            </div>
            <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 tracking-wide uppercase">
              <Clock size={12}/> Upcoming
            </span>
          </div>
          <h3 className="text-slate-500 font-bold mb-2">Next Follow-Up</h3>
          <div className="mt-auto">
            <p className="font-extrabold text-xl text-dark">Dr. Sarah Jenkins</p>
            <p className="text-primary font-bold text-sm mt-1">General Physician</p>
            <div className="bg-amber-50 text-amber-700 font-bold mt-4 text-sm flex items-center justify-center gap-2 py-2 rounded-xl">
              <CalendarClock size={16}/> Tomorrow, 10:30 AM
            </div>
          </div>
        </motion.div>
      </div>

      {/* 🔹 3. TIMELINE UI FOR MEDICAL HISTORY */}
      <motion.div variants={fadeUp} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-soft border border-slate-100 relative overflow-hidden">
        {/* Background watermark icon */}
        <Activity size={300} className="absolute -right-20 -bottom-20 text-slate-50/50 pointer-events-none" />
        
        <div className="flex items-center justify-between mb-10 relative z-10">
          <h3 className="text-2xl font-extrabold text-dark">Recent Medical History</h3>
          <button className="text-secondary font-bold text-sm hover:text-blue-800 flex items-center gap-1 bg-blue-50 px-4 py-2 rounded-lg transition-colors">
            View All <ChevronRight size={16}/>
          </button>
        </div>
        
        <div className="relative border-l-2 border-slate-100 ml-5 space-y-10 pb-4 z-10">
          
          {/* Timeline Item 1 */}
          <div className="relative pl-10 group">
            <div className="absolute -left-[11px] top-1.5 w-5 h-5 bg-secondary rounded-full border-4 border-white shadow-md group-hover:scale-125 transition-transform duration-300"></div>
            <div className="bg-bgLight p-6 rounded-2xl border border-slate-100 group-hover:shadow-md transition-shadow group-hover:border-secondary/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 gap-2">
                <h4 className="font-extrabold text-lg text-dark flex items-center gap-2">
                  <FileText size={18} className="text-secondary"/> Blood Test Results Uploaded
                </h4>
                <span className="text-xs font-bold text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">Oct 15, 2026</span>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">Complete Blood Count (CBC) report uploaded by City Care Pathlabs. All parameters are within normal ranges. Hemoglobin levels have improved since last visit.</p>
              
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-accent bg-teal-50 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 size={16}/> Reviewed by Doctor
                </div>
                <button className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                  <Download size={16}/> Download PDF
                </button>
              </div>
            </div>
          </div>

          {/* Timeline Item 2 */}
          <div className="relative pl-10 group">
            <div className="absolute -left-[11px] top-1.5 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-md group-hover:scale-125 transition-transform duration-300"></div>
            <div className="bg-bgLight p-6 rounded-2xl border border-slate-100 group-hover:shadow-md transition-shadow group-hover:border-primary/20">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 gap-2">
                <h4 className="font-extrabold text-lg text-dark flex items-center gap-2">
                  <Activity size={18} className="text-primary"/> Initial Consultation
                </h4>
                <span className="text-xs font-bold text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">Oct 10, 2026</span>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">Patient reported mild fever (100.2°F) and fatigue for the past 2 days. Prescribed basic rest, hydration, and paracetamol as needed. Advised blood test if symptoms persist.</p>
              
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg">
                Video Call Completed
              </div>
            </div>
          </div>

        </div>
      </motion.div>

    </motion.div>
  );
};

export default PatientDashboard;