import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RegisterDonor from "./components/RegisterDonor";
import SearchDonor from "./components/SearchDonor";
import Footer from "./components/Footer";
import "./styles/style.css";

function App() {
  return (
    <Router>
      <div className="home-page">
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/register" element={<RegisterDonor />} />
          <Route path="/search" element={<SearchDonor />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
