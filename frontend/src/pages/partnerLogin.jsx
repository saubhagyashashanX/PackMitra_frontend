import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../config/api";

export default function PartnerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        `${API}/partners/login`,
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      alert(res.data.message);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page-container">
      <div className="rocket-card">
        <h2 className="section-title"> Access Your Account</h2>

        <input
          type="email"
          placeholder="Registered Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter your Access Key"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button className="btn-primary" onClick={login}>
           Enter Control Panel
        </button>
      </div>
    </div>
  );
}


