import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../config/api";
import "./styles/admin.css";

function PartnerDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= FETCH PARTNER BOOKINGS ================= */

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("Please login to access dashboard");
        setLoading(false);
        return;
      }

      const res = await axios.get(`${API}/bookings/partner`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
      const errorMessage = err.response?.data?.message || "Failed to load dashboard. Please try again.";
      setError(errorMessage);
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        setTimeout(() => {
          navigate("/partner/login");
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ================= JOB ACTIONS ================= */

  const startJob = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/bookings/start/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert("Job started successfully");
      fetchBookings();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to start job";
      alert(errorMessage);
    }
  };

  const completeJob = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/bookings/complete/${id}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert("Job completed successfully");
      fetchBookings();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to complete job";
      alert(errorMessage);
    }
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("partner");
    navigate("/partner/login");
  };

  /* ================= UI ================= */

  return (
    <div className="admin-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h1 className="admin-title">Partner Dashboard</h1>
        <button 
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            background: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          Logout
        </button>
      </div>

      {loading && <p>Loading bookings...</p>}
      
      {error && (
        <div style={{
          padding: "16px",
          background: "#f8d7da",
          color: "#721c24",
          borderRadius: "8px",
          marginBottom: "16px"
        }}>
          {error}
        </div>
      )}

      {!loading && !error && bookings.length === 0 && (
        <p style={{ padding: "20px", textAlign: "center", color: "#6c757d" }}>
          No bookings assigned yet. Bookings will appear here once customers book and payment is confirmed.
        </p>
      )}

      {!loading && !error && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((b) => (
            <div className="card" key={b._id}>
              <p><b>Customer Name:</b> {b.customerName || "N/A"}</p>
              <p><b>Phone:</b> {b.customerPhone || "N/A"}</p>
              <p>
                <b>Route:</b> {b.pickupCity || "?"} → {b.dropCity || "?"}
              </p>
              <p><b>Distance:</b> {b.distanceKm || "N/A"} km</p>
              <p><b>Weight:</b> {b.weightKg || "N/A"} kg</p>
              <p><b>Price:</b> ₹{b.price || "N/A"}</p>
              <p><b>Payment Status:</b> {b.paymentStatus || "pending"}</p>

              <span className={`badge ${b.status}`}>
                {b.status?.toUpperCase() || "PENDING"}
              </span>

              {b.status === "assigned" && (
                <button
                  className="btn"
                  onClick={() => startJob(b._id)}
                >
                  Start Job
                </button>
              )}

              {b.status === "in-progress" && (
                <button
                  className="btn success"
                  onClick={() => completeJob(b._id)}
                >
                  Mark Completed
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PartnerDashboard;



