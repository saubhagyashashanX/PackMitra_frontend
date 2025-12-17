import { useState } from "react";
import axios from "axios";

export default function PartnerLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:5000/api/partners/login",
        { email, password }
      );

      // ✅ SAVE AUTH DATA
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("partner", JSON.stringify(res.data.partner));

      alert("Login successful");

      // ✅ REDIRECT TO DASHBOARD
      window.location.href = "/partner/dashboard";

    } catch (err) {
      // ✅ PROPER ERROR HANDLING
      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Server error. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Partner Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button
        onClick={login}
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          background: "#2563eb",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
}

