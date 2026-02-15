import React, { useState } from 'react';
// 🔹 FIXED: Added 'Link' to the import below
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, LayoutDashboard, Pill, CalendarClock, LogOut, 
  Menu, X, Bell, Search, Thermometer
} from 'lucide-react';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleLogout = () => {
    // Clear auth tokens here
    localStorage.removeItem('token');
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Current Symptoms', path: '/dashboard/symptoms', icon: Thermometer },
    { name: 'Prescriptions', path: '/dashboard/prescriptions', icon: Pill },
    { name: 'Follow-ups', path: '/dashboard/follow-ups', icon: CalendarClock },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)] relative z-20">
      
      {/* 🔹 Brand Logo (Clickable & Sized properly) */}
      <div className="h-24 flex items-center px-6 border-b border-slate-50">
        <Link to="/" className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Curelex Logo" 
            className="w-40 md:w-48 h-auto object-contain transform hover:scale-105 transition-transform" 
          />
        </Link>
      </div>
      
      {/* User Profile Summary */}
      <div className="p-6 flex items-center gap-4 mx-4 mt-6 bg-bgLight rounded-[1.5rem] border border-slate-100">
        <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
          A
        </div>
        <div>
          <p className="font-bold text-dark text-sm">Aryan</p>
          <p className="text-xs text-slate-500 font-medium">Patient Account</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Main Menu</p>
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/dashboard'}
            onClick={() => setIsMobileSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 relative overflow-hidden group ${
                isActive 
                ? 'text-primary bg-primary/10' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-dark'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div layoutId="activeNavIndicator" className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                )}
                <link.icon size={20} className={isActive ? "text-primary" : "text-slate-400 group-hover:text-secondary transition-colors"} />
                <span className="relative z-10">{link.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-6 border-t border-slate-50">
        <button 
          onClick={handleLogout} 
          className="flex items-center gap-3 w-full px-4 py-3.5 text-slate-500 font-bold hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors group"
        >
          <LogOut size={20} className="text-slate-400 group-hover:text-rose-500 transition-colors" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-bgLight font-sans overflow-hidden">
      
      {/* 🔹 DESKTOP SIDEBAR */}
      <aside className="w-72 hidden lg:block shrink-0 z-20">
        <SidebarContent />
      </aside>

      {/* 🔹 MOBILE SIDEBAR (Drawer) */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
              onClick={() => setIsMobileSidebarOpen(false)}
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="absolute top-0 left-0 h-full w-[280px] shadow-2xl"
            >
              <SidebarContent />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🔹 MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Top Header (Search & Notifications) */}
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 lg:px-10 shrink-0 z-10 sticky top-0">
          
          <div className="flex items-center gap-4 w-full max-w-md">
            <button onClick={() => setIsMobileSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors">
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 w-full focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
              <Search size={18} className="text-slate-400 mr-2" />
              <input type="text" placeholder="Search records, doctors..." className="bg-transparent border-none outline-none w-full text-sm font-medium text-dark placeholder:text-slate-400" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-10 h-10 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-all relative">
              <Bell size={18} />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-accent border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 scroll-smooth relative">
          <div className="absolute top-[-5%] right-[-5%] w-96 h-96 bg-secondary/5 rounded-full filter blur-[80px] pointer-events-none"></div>
          
          {/* Renders PatientDashboard.jsx here */}
          <Outlet /> 
        </div>
      </main>

    </div>
  );
};

export default DashboardLayout;