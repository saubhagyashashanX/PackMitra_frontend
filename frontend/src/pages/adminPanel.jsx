import { useEffect, useState } from "react";
import axios from "axios";
import API from "../config/api";
import "./styles/admin.css";
import "./styles/main.css";

function AdminPanel() {
  const [partners, setPartners] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedPartner, setSelectedPartner] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ---------------- FETCH DATA ---------------- */

  useEffect(() => {
    // Check if user has admin role
    const partnerStr = localStorage.getItem("partner");
    if (!partnerStr) {
      setError("No partner data found. Please login again.");
      setLoading(false);
      return;
    }

    try {
      const partner = JSON.parse(partnerStr);
      if (partner.role !== "admin") {
        setError("Access denied. Admin privileges required.");
        setLoading(false);
        return;
      }
    } catch (err) {
      setError("Error verifying admin access. Please login again.");
      setLoading(false);
      return;
    }

    fetchPartners();
    fetchBookings();
  }, []);

  const fetchPartners = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API}/partners`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setPartners(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Failed to load partners", err);
      if (err.response?.status === 403) {
        setError("Access denied. Admin privileges required.");
        localStorage.removeItem("token");
        localStorage.removeItem("partner");
        setTimeout(() => {
          window.location.href = "/partner/login";
        }, 2000);
      } else {
        setError("Failed to load partners. Please try again.");
      }
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API}/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to load bookings", err);
      if (err.response?.status === 403) {
        setError("Access denied. Admin privileges required.");
      }
    }
  };

  /* ---------------- PARTNER ACTIONS ---------------- */

  const approvePartner = async (partnerId) => {
    if (!window.confirm("Are you sure you want to approve this partner?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/partners/approve/${partnerId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert("Partner approved successfully");
      fetchPartners();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Access denied. Admin privileges required.");
      } else {
        alert("Failed to approve partner");
      }
    }
  };

  const rejectPartner = async (partnerId) => {
    if (!window.confirm("Are you sure you want to reject this partner?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/partners/reject/${partnerId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert("Partner rejected");
      fetchPartners();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Access denied. Admin privileges required.");
      } else {
        alert("Failed to reject partner");
      }
    }
  };

  /* ---------------- ASSIGN BOOKING ---------------- */

  const assignBooking = async (bookingId) => {
    const partnerId = selectedPartner[bookingId];

    if (!partnerId) {
      alert("Please select a partner first");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API}/bookings/assign/${bookingId}`, {
        partnerId,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert("Booking assigned successfully");
      fetchBookings();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Access denied. Admin privileges required.");
      } else {
        alert("Failed to assign booking");
      }
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="page-container">
      <div style={{ width: "100%", maxWidth: "1400px", margin: "0 auto", padding: "40px 20px" }}>
        <h1 className="admin-title" style={{ color: "#ffffff", textAlign: "center", marginBottom: "40px" }}>
          Admin Dashboard
        </h1>

      {loading && (
        <p style={{ color: "#ffffff", textAlign: "center", padding: "20px" }}>
          Loading...
        </p>
      )}

      {error && (
        <div style={{
          padding: "16px",
          background: "#f8d7da",
          color: "#721c24",
          borderRadius: "8px",
          marginBottom: "16px",
          textAlign: "center"
        }}>
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
      {/* ================= PARTNERS ================= */}
      <h2 className="section-title" style={{ color: "#ffffff", marginTop: "0" }}>Partners</h2>

      {partners.length === 0 && <p style={{ color: "#ffffff", textAlign: "center", padding: "20px" }}>No partners found</p>}

      {/* Pending Partners - Need Approval */}
      {partners.filter((p) => p.status === "pending").length > 0 && (
        <>
          <h3 className="subsection-title" style={{ marginTop: "24px", marginBottom: "16px", color: "#ffffff", fontSize: "22px", fontWeight: "600" }}>
            ⏳ Pending Approval ({partners.filter((p) => p.status === "pending").length})
          </h3>
          <div className="card-grid">
            {partners
              .filter((p) => p.status === "pending")
              .map((p) => (
                <div key={p._id} className="rocket-card" style={{ border: "2px solid #ff9800" }}>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Company:</b> {p.companyName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Owner:</b> {p.ownerName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Email:</b> {p.email}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Phone:</b> {p.phone || "N/A"}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Base price:</b> ₹{p.basePrice ?? 0} / move</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Registered:</b> {new Date(p.createdAt).toLocaleDateString()}</p>
                  <span className={`badge ${p.status}`} style={{ 
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "700",
                    background: "#ff9800",
                    color: "#ffffff"
                  }}>
                    {p.status.toUpperCase()}
                  </span>
                  <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
                    <button
                      className="btn-primary"
                      onClick={() => approvePartner(p._id)}
                      style={{ flex: 1, background: "#28a745" }}
                    >
                      ✓ Approve
                    </button>
                    <button
                      className="btn-primary"
                      onClick={() => rejectPartner(p._id)}
                      style={{ 
                        flex: 1, 
                        background: "#dc3545"
                      }}
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </>
      )}

      {/* Approved Partners */}
      {partners.filter((p) => p.status === "approved").length > 0 && (
        <>
          <h3 className="subsection-title" style={{ marginTop: "24px", marginBottom: "16px", color: "#ffffff", fontSize: "22px", fontWeight: "600" }}>
            ✓ Approved Partners ({partners.filter((p) => p.status === "approved").length})
          </h3>
          <div className="card-grid">
            {partners
              .filter((p) => p.status === "approved")
              .map((p) => (
                <div key={p._id} className="rocket-card">
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Company:</b> {p.companyName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Owner:</b> {p.ownerName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Email:</b> {p.email}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Phone:</b> {p.phone || "N/A"}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Base price:</b> ₹{p.basePrice ?? 0} / move</p>
                  <span className={`badge ${p.status}`} style={{ 
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "700",
                    background: "#28a745",
                    color: "#ffffff"
                  }}>
                    {p.status.toUpperCase()}
                  </span>
                </div>
              ))}
          </div>
        </>
      )}

      {/* Rejected Partners */}
      {partners.filter((p) => p.status === "rejected").length > 0 && (
        <>
          <h3 className="subsection-title" style={{ marginTop: "24px", marginBottom: "16px", color: "#ffffff", fontSize: "22px", fontWeight: "600" }}>
            ✗ Rejected Partners ({partners.filter((p) => p.status === "rejected").length})
          </h3>
          <div className="card-grid">
            {partners
              .filter((p) => p.status === "rejected")
              .map((p) => (
                <div key={p._id} className="rocket-card" style={{ opacity: 0.7 }}>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Company:</b> {p.companyName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Owner:</b> {p.ownerName}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Email:</b> {p.email}</p>
                  <p style={{ color: "#333333", margin: "8px 0" }}><b>Phone:</b> {p.phone || "N/A"}</p>
                  <span className={`badge ${p.status}`} style={{ 
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "700",
                    background: "#dc3545",
                    color: "#ffffff"
                  }}>
                    {p.status.toUpperCase()}
                  </span>
                </div>
              ))}
          </div>
        </>
      )}

      {/* ================= BOOKINGS ================= */}
      <h2 className="section-title" style={{ color: "#ffffff", marginTop: "40px" }}>Customer Bookings</h2>

      {bookings.length === 0 && <p style={{ color: "#ffffff", textAlign: "center", padding: "20px" }}>No bookings yet</p>}

      <div className="card-grid">
        {bookings.map((b) => (
          <div key={b._id} className="rocket-card">
            <p style={{ color: "#333333", margin: "8px 0" }}><b>Name:</b> {b.customerName || "N/A"}</p>
            <p style={{ color: "#333333", margin: "8px 0" }}><b>Phone:</b> {b.customerPhone || "N/A"}</p>
            <p style={{ color: "#333333", margin: "8px 0" }}>
              <b>Route:</b> {b.pickupCity || "?"} → {b.dropCity || "?"}
            </p>

            <span className={`badge ${b.status}`} style={{ 
              display: "inline-block",
              marginTop: "12px",
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: "700",
              background: b.status === "pending" ? "#ff9800" : b.status === "assigned" ? "#17a2b8" : b.status === "in-progress" ? "#7c3aed" : "#28a745",
              color: "#ffffff"
            }}>
              {b.status?.toUpperCase()}
            </span>

            {b.status === "pending" && (
              <>
                <select
                  style={{
                    width: "100%",
                    marginTop: "14px",
                    padding: "12px",
                    borderRadius: "10px",
                    background: "#ffffff",
                    color: "#333333",
                    border: "1px solid #ced4da",
                    outline: "none"
                  }}
                  onChange={(e) =>
                    setSelectedPartner({
                      ...selectedPartner,
                      [b._id]: e.target.value,
                    })
                  }
                >
                  <option value="">-- Select Partner --</option>
                  {partners
                    .filter((p) => p.status === "approved")
                    .map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.companyName}
                      </option>
                    ))}
                </select>

                <button
                  className="btn-primary"
                  onClick={() => assignBooking(b._id)}
                  style={{ marginTop: "14px" }}
                >
                  Assign Booking
                </button>
              </>
            )}
          </div>
        ))}
      </div>
        </>
      )}
      </div>
    </div>
  );
}

export default AdminPanel;







