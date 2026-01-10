import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/mainlayouts";

import Home from "./pages/Home";
import Booking from "./pages/Booking";
import PartnerRegister from "./pages/partnerRegister";
import PartnerLogin from "./pages/partnerLogin";
import PartnerDashboard from "./pages/partnerDashboard";
import AdminPanel from "./pages/adminPanel";
import Track from "./pages/Track";
import FAQ from "./pages/FAQ";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/track" element={<Track />} />
          {/* Match the partner registration link path so the page isn't blank */}
          <Route path="/partner/register" element={<PartnerRegister />} />
          <Route path="/partner/login" element={<PartnerLogin />} />
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <PartnerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requireAdmin={true}>
                <AdminPanel />
              </ProtectedRoute>
            } 
          />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;





