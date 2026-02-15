import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { 
  ShieldCheck, Heart, Target, Lightbulb, Users, Award, 
  Database, Lock, Server, ArrowRight, Quote, Activity, Building2, BrainCircuit, CheckCircle 
} from 'lucide-react';

// --- CUSTOM ANIMATED COUNTER COMPONENT ---
const AnimatedCounter = ({ value, suffix = "", duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = value / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          clearInterval(timer);
          setCount(value);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const About = () => {
  // --- SCROLL PROGRESS BAR ---
  const { scrollYProgress } = useScroll();
  
  // --- PARALLAX EFFECT ---
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  // --- ANIMATION VARIANTS ---
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const floatAnimation = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 2, -2, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <div className="bg-bgLight font-sans overflow-hidden relative">
      
      {/* 🔴 TOP SCROLL PROGRESS INDICATOR */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary origin-left z-[60]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* 🔹 FLOATING ABSTRACT SHAPES (Background) */}
      <motion.div style={{ y: y1 }} className="absolute top-[10%] left-[-5%] w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></motion.div>
      <motion.div style={{ y: y2 }} className="absolute top-[40%] right-[-5%] w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></motion.div>

      {/* 1️⃣ HERO SECTION */}
      <section className="pt-36 pb-20 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <motion.div className="flex-1 space-y-6 text-center lg:text-left" initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={fadeUp} className="inline-block bg-white px-5 py-2 rounded-full shadow-sm border border-slate-200 mb-2">
            <span className="text-secondary font-bold text-sm tracking-wide uppercase">Who We Are</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-extrabold text-dark leading-[1.1] tracking-tight">
            Redefining Healthcare Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Innovation</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
            We are building a secure and intelligent digital healthcare ecosystem that empowers patients and doctors with seamless technology-driven solutions.
          </motion.p>
        </motion.div>
        <div className="flex-1 w-full relative h-[450px]">
          <motion.div variants={floatAnimation} animate="animate" className="relative w-full h-full z-10 flex justify-center items-center">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full transform rotate-12 opacity-10 blur-3xl"></div>
             {/* 3D Medical Hologram Placeholder */}
             <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="3D Healthcare Tech" className="rounded-[3rem] shadow-2xl object-cover w-4/5 h-4/5 border-[8px] border-white relative z-10" />
          </motion.div>
        </div>
      </section>

      {/* 2️⃣ OUR STORY & ANIMATED TIMELINE (UPDATED TO PREMIUM CARDS) */}
      <section className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-20">
          <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-dark mb-6">Our Journey</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            Founded with a vision to simplify healthcare management, our platform bridges the gap between patients and medical professionals through a secure and intuitive digital system.
          </motion.p>
        </motion.div>

        {/* Timeline Line */}
        <div className="relative border-l-4 border-slate-200 ml-6 md:ml-[50%] md:translate-x-[-2px] space-y-16">
          {[
            { year: "2022", title: "The Ideation", desc: "Recognized the flaw in paper-based prescriptions and started coding the prototype for a digital solution." },
            { year: "2024", title: "First 1,000 Doctors", desc: "Successfully onboarded verified medical professionals and launched our secure cloud records platform." },
            { year: "2026", title: "AI Integration", desc: "Introduced smart follow-up tracking and intelligent symptom analysis to enhance patient care." }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }} 
              className={`relative pl-10 md:pl-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pr-14 md:mr-auto' : 'md:pl-14 md:ml-auto'} group`}
            >
              
              {/* Timeline Center Dot */}
              <div className={`absolute top-1/2 -translate-y-1/2 -left-[30px] md:left-auto ${idx % 2 === 0 ? 'md:-right-[22px]' : 'md:-left-[22px]'} w-10 h-10 bg-white border-4 border-accent rounded-full flex items-center justify-center shadow-md group-hover:scale-125 group-hover:border-primary transition-all duration-300 z-20`}>
                <div className="w-3 h-3 bg-primary rounded-full group-hover:bg-accent transition-colors"></div>
              </div>

              {/* TIMELINE CARD WITH HOVER EFFECT */}
              <div className={`bg-white p-8 rounded-[2rem] shadow-soft border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden text-left ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                
                {/* Card Background Glow */}
                <div className={`absolute -top-10 ${idx % 2 === 0 ? '-left-10' : '-right-10'} w-32 h-32 bg-primary/5 rounded-full filter blur-2xl group-hover:bg-accent/10 transition-colors duration-500`}></div>
                
                <span className="inline-block bg-accent/10 text-accent font-extrabold text-sm px-4 py-1.5 rounded-full mb-4 tracking-wider relative z-10">
                  {item.year}
                </span>
                
                <h3 className="text-2xl font-bold text-dark mb-3 relative z-10">{item.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed relative z-10">{item.desc}</p>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

      {/* 3️⃣ VISION & MISSION (Glassmorphism Cards) */}
      <section className="py-20 px-4 max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Vision */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-xl p-12 rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(14,116,144,0.1)] border border-white relative overflow-hidden group hover:-translate-y-2 transition-transform">
          <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform"><Lightbulb size={40}/></div>
          <h2 className="text-3xl font-extrabold text-dark mb-4">Our Vision</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">To become the most trusted and secure digital healthcare platform globally, ensuring accessible and intelligent healthcare for all.</p>
        </motion.div>
        
        {/* Mission */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-dark to-slate-900 p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full filter blur-[80px]"></div>
          <div className="w-20 h-20 bg-secondary/20 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:scale-110 transition-transform relative z-10"><Target size={40}/></div>
          <h2 className="text-3xl font-extrabold text-white mb-4 relative z-10">Our Mission</h2>
          <ul className="space-y-3 text-slate-300 font-medium relative z-10">
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-accent"/> Enable secure digital medical records</li>
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-accent"/> Connect verified doctors with patients</li>
            <li className="flex items-center gap-3"><CheckCircle size={20} className="text-accent"/> Simplify follow-ups and prescriptions</li>
          </ul>
        </motion.div>
      </section>

      {/* 4️⃣ CORE VALUES */}
      <section className="py-24 px-4 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-dark">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Lock size={32}/>, title: "Security First", desc: "Uncompromised data protection.", color: "text-primary", bg: "bg-primary/10" },
              { icon: <ShieldCheck size={32}/>, title: "Trust & Transparency", desc: "Clear, honest medical practices.", color: "text-secondary", bg: "bg-secondary/10" },
              { icon: <BrainCircuit size={32}/>, title: "Innovation Driven", desc: "Always adopting the latest tech.", color: "text-accent", bg: "bg-accent/10" },
              { icon: <Heart size={32}/>, title: "Patient-Centric", desc: "You are at the heart of what we do.", color: "text-rose-500", bg: "bg-rose-500/10" }
            ].map((val, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} 
                className="bg-bgLight p-8 rounded-[2rem] border border-slate-100 hover:border-accent hover:shadow-[0_0_20px_rgba(20,184,166,0.2)] transition-all duration-300 group hover:-translate-y-2">
                <div className={`w-16 h-16 ${val.bg} ${val.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>{val.icon}</div>
                <h3 className="text-xl font-bold text-dark mb-2">{val.title}</h3>
                <p className="text-slate-500 font-medium">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5️⃣ IMPACT & STATISTICS (Animated Counters) */}
      <section className="py-20 px-4 relative overflow-hidden bg-primary text-white text-center">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
          {[
            { value: 10000, suffix: "+", label: "Registered Patients" },
            { value: 500, suffix: "+", label: "Verified Doctors" },
            { value: 25, suffix: "+", label: "Partner Hospitals" },
            { value: 98, suffix: "%", label: "Satisfaction Rate" }
          ].map((stat, idx) => (
            <div key={idx}>
              <h3 className="text-5xl lg:text-6xl font-extrabold mb-2 text-accent">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="font-bold tracking-widest uppercase text-sm opacity-80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6️⃣ OUR TECHNOLOGY & 7️⃣ 3D HIGHLIGHT */}
      <section className="py-24 px-4 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-extrabold text-dark mb-6">Powered by Modern Technology</h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              Our system is built using scalable and secure technologies to ensure performance, reliability, and data protection. We utilize encrypted storage systems, role-based authentication, and cloud-based architecture to deliver seamless healthcare services.
            </p>
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-white shadow-soft rounded-xl flex items-center justify-center text-secondary border border-slate-100"><Database size={28}/></div>
              <div className="w-14 h-14 bg-white shadow-soft rounded-xl flex items-center justify-center text-primary border border-slate-100"><Server size={28}/></div>
              <div className="w-14 h-14 bg-white shadow-soft rounded-xl flex items-center justify-center text-accent border border-slate-100"><ShieldCheck size={28}/></div>
            </div>
          </motion.div>
        </div>

        <div className="flex-1 w-full relative h-[400px]">
          <motion.div variants={floatAnimation} animate="animate" className="relative z-10 h-full flex items-center justify-center">
             <div className="absolute inset-0 bg-secondary/10 rounded-full filter blur-3xl"></div>
             {/* 3D Dashboard/Hologram Image */}
             <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Technology Dashboard" className="rounded-3xl shadow-2xl border-4 border-white relative z-10 w-4/5 object-cover" />
          </motion.div>
        </div>
      </section>

      {/* 8️⃣ LEADERSHIP / TEAM */}
      <section className="py-24 px-4 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-dark mb-16">Meet the Leadership</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "Aryan", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Dr. Sarah Jenkins", role: "Chief Medical Advisor", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Sujal", role: "Chief Technology Officer", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
            ].map((member, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.2 }} className="group">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 shadow-xl border-4 border-white group-hover:scale-105 transition-transform duration-300">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="text-2xl font-bold text-dark">{member.name}</h3>
                <p className="text-primary font-bold mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9️⃣ TESTIMONIALS */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-dark text-center mb-16">What People Say</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white p-10 rounded-[2rem] shadow-soft border border-slate-100 relative">
            <Quote className="absolute top-8 right-8 text-slate-100" size={60}/>
            <p className="text-xl text-slate-700 font-medium italic mb-8 relative z-10">"The platform has transformed the way we manage patient follow-ups. The AI analytics and cloud storage have cut our admin time in half."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center font-bold">H</div>
              <div><h4 className="font-bold text-dark">City Care Hospital</h4><p className="text-sm text-slate-500">Partner Facility</p></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white p-10 rounded-[2rem] shadow-soft border border-slate-100 relative">
            <Quote className="absolute top-8 right-8 text-slate-100" size={60}/>
            <p className="text-xl text-slate-700 font-medium italic mb-8 relative z-10">"I can finally keep all my family's medical records in one place securely. Booking consultations is faster than ever."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">M</div>
              <div><h4 className="font-bold text-dark">Michael R.</h4><p className="text-sm text-slate-500">Verified Patient</p></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 🔟 CALL TO ACTION */}
      <section className="py-20 px-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-6xl mx-auto bg-gradient-to-r from-primary via-secondary to-dark rounded-[3rem] p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Join Our Mission to Transform Healthcare Digitally</h2>
            <Link to="/services" className="inline-flex items-center gap-2 bg-white text-secondary px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl">
              Explore Services <ArrowRight size={20}/>
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default About;