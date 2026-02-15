import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Real app mein ye token backend se validate hota hai
  // Abhi hum bas check kar rahe hain ki token localStorage mein hai ya nahi
  const token = localStorage.getItem('token');
  
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;