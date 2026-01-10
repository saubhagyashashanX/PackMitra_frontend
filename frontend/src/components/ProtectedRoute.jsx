import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const token = localStorage.getItem("token");
  const partnerStr = localStorage.getItem("partner");
  
  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/partner/login" replace />;
  }

  // If admin access required, check role
  if (requireAdmin) {
    if (!partnerStr) {
      return <Navigate to="/partner/login" replace />;
    }
    
    try {
      const partner = JSON.parse(partnerStr);
      if (partner.role !== "admin") {
        alert("Access denied. Admin privileges required.");
        return <Navigate to="/dashboard" replace />;
      }
    } catch (err) {
      console.error("Error parsing partner data:", err);
      return <Navigate to="/partner/login" replace />;
    }
  }

  return children;
}
