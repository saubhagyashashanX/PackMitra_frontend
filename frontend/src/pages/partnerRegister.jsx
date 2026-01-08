import { useState } from "react";
import axios from "axios";
import API from "../config/api";


export default function PartnerRegister() {
  const [companyName, setCompanyName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [basePrice, setBasePrice] = useState("");

  const register = async () => {
    // Validate required fields
    if (!companyName || !ownerName || !email || !phone || !password) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const res = await axios.post(
        `${API}/partners/register`,
        {
          companyName,
          ownerName,
          email,
          phone,
          password,
          basePrice: basePrice ? Number(basePrice) : undefined,
        }
      );
      alert(res.data.message);
      
      // Reset form on success
      setCompanyName("");
      setOwnerName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setBasePrice("");
    } catch (err) {
      console.error("Registration error:", err);
      const errorMessage = err.response?.data?.message || 
                           err.message || 
                           "Failed to register. Please check if the server is running and database is connected.";
      alert(errorMessage);
    }
  };

  return (
    <div className="page-container">
      <div className="rocket-card">
        <h2 className="section-title">Register Yourself</h2>

        <input
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Owner Name"
          value={ownerName}
          onChange={(e) => setOwnerName(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Access Key (Password)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          min="0"
          step="50"
          placeholder="Base price per move (₹)"
          value={basePrice}
          onChange={(e) => setBasePrice(e.target.value)}
        />

        <br /><br />

        <button className="btn-primary" onClick={register}>
          Request Launch Approval
        </button>
      </div>
    </div>
  );
}

