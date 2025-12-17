import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminPanel() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPartners = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:5000/api/partners/all"
      );
      setPartners(res.data);
    } catch (err) {
      alert("Failed to load partners");
    } finally {
      setLoading(false);
    }
  };

  const approvePartner = async (id) => {
    await axios.put(
      `http://127.0.0.1:5000/api/partners/approve/${id}`
    );
    fetchPartners();
  };

  const rejectPartner = async (id) => {
    await axios.put(
      `http://127.0.0.1:5000/api/partners/reject/${id}`
    );
    fetchPartners();
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  if (loading) return <h2>Loading partners...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      {partners.length === 0 && <p>No partners found</p>}

      {partners.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "6px"
          }}
        >
          <p><b>Company:</b> {p.companyName}</p>
          <p><b>Email:</b> {p.email}</p>
          <p><b>Owner:</b> {p.ownerName}</p>
          <p><b>Status:</b> {p.status}</p>

          {p.status === "pending" && (
            <>
              <button
                onClick={() => approvePartner(p._id)}
                style={{ marginRight: "10px", background: "green", color: "white" }}
              >
                Approve
              </button>

              <button
                onClick={() => rejectPartner(p._id)}
                style={{ background: "red", color: "white" }}
              >
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}


