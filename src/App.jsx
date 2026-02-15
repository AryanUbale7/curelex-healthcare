import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout'; 

// Pages
import Home from './pages/Home';
import About from './pages/About'; 
import Services from './pages/Services'; 
import Contact from './pages/Contact'; 
import PatientSignin from './pages/PatientSignin';
import PatientSignup from './pages/PatientSignup';
import DoctorSignup from './pages/DoctorSignup';
import PatientDashboard from './pages/PatientDashboard';

// 🔹 NEW FEATURE PAGES IMPORTED
import OnlineConsultation from './pages/OnlineConsultation';
import DigitalPrescriptions from './pages/DigitalPrescriptions';
import ForgotPassword from './pages/ForgotPassword';
function App() {
  return (
    <Router>
      <Routes>
        
        {/* PUBLIC ROUTES (Wrapped with Navbar & Footer) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* 🔹 NEW FEATURE ROUTES ADDED HERE */}
          <Route path="/services/online-consultation" element={<OnlineConsultation />} />
          <Route path="/services/digital-prescriptions" element={<DigitalPrescriptions />} />
        </Route>
        
        {/* AUTHENTICATION ROUTES */}
        <Route path="/login" element={<PatientSignin />} />
        <Route path="/register/patient" element={<PatientSignup />} />
        <Route path="/register/doctor" element={<DoctorSignup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        {/* PROTECTED DASHBOARD ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<PatientDashboard />} />
          </Route>
        </Route>

      </Routes>
    </Router>
  );
}

export default App;