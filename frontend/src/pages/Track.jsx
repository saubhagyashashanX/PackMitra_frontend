import { useState } from "react";
import axios from "axios";
import "./track.css";

function Track() {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState([]);

  const track = async () => {
    if (!phone) {
      alert("Please enter your phone number");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(
        `http://127.0.0.1:5000/api/bookings/by-phone/${encodeURIComponent(
          phone
        )}`
      );
      setBookings(res.data || []);
      if (res.data.length === 0) {
        alert("No bookings found for this phone number");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tracking info");
    } finally {
      setLoading(false);
    }
  };

  const badgeForStatus = (status) => {
    switch (status) {
      case "assigned":
        return "In transit";
      case "in-progress":
        return "Out for delivery";
      case "completed":
        return "Delivered";
      default:
        return "Pending";
    }
  };

  return (
    <div className="track-page">
      <div className="track-wrapper">
        <div className="track-form">
          <h2 className="track-title">Track your shipment</h2>
          <p className="track-subtitle">
            Enter the phone number you used while booking.
          </p>
          <input
            type="text"
            placeholder="Registered phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button className="track-btn" onClick={track} disabled={loading}>
            {loading ? "Checking..." : "Track Shipment"}
          </button>
        </div>

        {bookings.length > 0 && (
          <div className="track-results">
            {bookings.map((b) => (
              <div key={b._id} className="track-card">
                <div className="track-header">
                  <div className="track-route">
                    {b.pickupCity || "?"} → {b.dropCity || "?"}
                  </div>
                  <span className={`track-status status-${b.status}`}>
                    {badgeForStatus(b.status)}
                  </span>
                </div>
                <p className="track-meta">
                  <b>Name:</b> {b.customerName || "N/A"}
                </p>
                {b.assignedPartner && (
                  <p className="track-meta">
                    <b>Partner:</b> {b.assignedPartner.companyName}
                  </p>
                )}
                {b.price && (
                  <p className="track-meta">
                    <b>Price:</b> ₹{b.price}
                  </p>
                )}
                <div className="track-timeline">
                  <div
                    className={`dot ${
                      b.status === "pending" ? "active" : "done"
                    }`}
                  />
                  <div className="line" />
                  <div
                    className={`dot ${
                      b.status === "assigned" ||
                      b.status === "in-progress" ||
                      b.status === "completed"
                        ? "active"
                        : ""
                    }`}
                  />
                  <div className="line" />
                  <div
                    className={`dot ${
                      b.status === "in-progress" || b.status === "completed"
                        ? "active"
                        : ""
                    }`}
                  />
                  <div className="line" />
                  <div
                    className={`dot ${
                      b.status === "completed" ? "active" : ""
                    }`}
                  />
                  <div className="timeline-labels">
                    <span>Booked</span>
                    <span>Assigned</span>
                    <span>Out for delivery</span>
                    <span>Delivered</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Track;




