import { useEffect, useState } from "react";
import axios from "axios";
import "./styles/admin.css";
const API = "http://127.0.0.1:5000/api";

function AdminPanel() {
  const [partners, setPartners] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedPartner, setSelectedPartner] = useState({});

  /* ---------------- FETCH DATA ---------------- */

  useEffect(() => {
    fetchPartners();
    fetchBookings();
  }, []);

  const fetchPartners = async () => {
    try {
      const res = await axios.get(`${API}/partners`);
      setPartners(res.data);
    } catch (err) {
      console.error("Failed to load partners", err);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API}/bookings`);
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to load bookings", err);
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
      await axios.put(`${API}/bookings/assign/${bookingId}`, {
        partnerId,
      });

      alert("Booking assigned successfully");
      fetchBookings();
    } catch (err) {
      console.error(err);
      alert("Failed to assign booking");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* ================= PARTNERS ================= */}
      <h2 className="section-title">Partners</h2>

      {partners.length === 0 && <p>No partners found</p>}

      <div className="card-grid">
        {partners.map((p) => (
          <div key={p._id} className="card">
            <p><b>Company:</b> {p.companyName}</p>
            <p><b>Email:</b> {p.email}</p>
            <p><b>Owner:</b> {p.ownerName}</p>
            <p><b>Base price:</b> ₹{p.basePrice ?? 0} / move</p>
            <span className={`badge ${p.status}`}>
              {p.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>

      {/* ================= BOOKINGS ================= */}
      <h2 className="section-title">Customer Bookings</h2>

      {bookings.length === 0 && <p>No bookings yet</p>}

      <div className="card-grid">
        {bookings.map((b) => (
          <div key={b._id} className="card">
            <p><b>Name:</b> {b.customerName || "N/A"}</p>
<p><b>Phone:</b> {b.customerPhone || "N/A"}</p>
<p>
  <b>Route:</b> {b.pickupCity || "?"} → {b.dropCity || "?"}
</p>


            <span className={`badge ${b.status}`}>
              {b.status?.toUpperCase()}
            </span>

            {b.status === "pending" && (
              <>
                <select
                  className="select"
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
                  className="btn"
                  onClick={() => assignBooking(b._id)}
                >
                  Assign Booking
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;







