import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminPanel from "./pages/adminPanel";
import PartnerLogin from "./pages/partnerLogin";
import PartnerRegister from "./pages/partnerRegister";
import PartnerDashboard from "./pages/partnerDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home page → Register + Login */}
        <Route
          path="/"
          element={
            <>
              <PartnerRegister />
              <hr />
              <PartnerLogin />
            </>
          }
        />

        {/* Partner Dashboard */}
        <Route path="/dashboard" element={<PartnerDashboard />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminPanel />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;



