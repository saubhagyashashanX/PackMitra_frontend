import { useEffect } from "react";

export default function PartnerDashboard() {
  const partner = JSON.parse(localStorage.getItem("partner"));
  const token = localStorage.getItem("token");

  useEffect(() => {
  
    if (!token || !partner) {
      window.location.href = "/";
    }
  }, []);

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>Welcome, {partner?.companyName}</h1>

      <p><b>Owner:</b> {partner?.ownerName}</p>
      <p><b>Email:</b> {partner?.email}</p>
      <p><b>Phone:</b> {partner?.phone}</p>
      <p><b>Status:</b> {partner?.status}</p>

      <br />

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
        style={{
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}
