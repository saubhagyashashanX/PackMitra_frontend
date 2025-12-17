import { useState } from "react";
import axios from "axios";

export default function PartnerRegister() {
  const [form, setForm] = useState({
    companyName: "",
    ownerName: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post("http://127.0.0.1:5000/api/partners/register", form)
    alert("Registered Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Partner Registration</h2>
      <input name="companyName" placeholder="Company Name" onChange={handleChange} />
      <input name="ownerName" placeholder="Owner Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
}
