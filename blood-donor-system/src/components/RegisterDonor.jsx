import { useState } from "react";
import axios from "axios";
import "../styles/donor.css";

function RegisterDonor() {
  const [formData, setFormData] = useState({
    name: "", email: "", blood: "", phone: "", location: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:5000/register", formData);
      alert("Donor registered successfully!");
    } catch (err) {
      console.error(err);
      alert("Error registering donor");
    }
  };

  return (
    <div className="container">
      <h1>Become a Donor</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input id="name" type="text" value={formData.name} onChange={handleChange} required />

        <label htmlFor="email">Email Address</label>
        <input id="email" type="email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="blood">Blood Group</label>
        <select id="blood" value={formData.blood} onChange={handleChange} required>
          <option value="">Select</option>
          <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
        </select>

        <label htmlFor="phone">Phone Number</label>
        <input id="phone" type="tel" value={formData.phone} onChange={handleChange} required />

        <label htmlFor="location">Location</label>
        <input id="location" type="text" value={formData.location} onChange={handleChange} required />

        <button type="submit">Register as Donor</button>
      </form>
    </div>
  );
}

export default RegisterDonor;
