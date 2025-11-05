import { useState } from "react";
import axios from "axios";
import "../styles/search.css";

function SearchDonor() {
  const [criteria, setCriteria] = useState({ blood_group: "", city: "" });
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    setCriteria({ ...criteria, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get("http://127.0.0.1:5000/search", { params: criteria });
      setResults(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching donors");
    }
  };

  return (
    <main className="search-container">
      <h1>Find a Blood Donor</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <label>Blood Group</label>
        <select name="blood_group" value={criteria.blood_group} onChange={handleChange}>
          <option value="">--Select--</option>
          <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
          <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
        </select>

        <label>City</label>
        <input name="city" type="text" value={criteria.city} onChange={handleChange} />

        <button type="submit" className="btn">Search</button>
      </form>

      <section className="results">
        {results.length > 0 ? (
          <ul>
            {results.map((donor, i) => (
              <li key={i}>{donor.name} ({donor.blood}) - {donor.city} - {donor.phone}</li>
            ))}
          </ul>
        ) : (
          <p>No donors found</p>
        )}
      </section>
    </main>
  );
}

export default SearchDonor;
