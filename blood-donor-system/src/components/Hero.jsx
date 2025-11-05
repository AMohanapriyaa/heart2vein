import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <h1>Connecting Donors and Recipients</h1>
      <p>Your donation can save lives. Join our community today.</p>
      <div className="hero-buttons">
        <Link to="/register" className="btn">Become a Donor</Link>
        <Link to="/signin" className="btn secondary-btn">Sign In</Link>
      </div>
    </section>
  );
}
export default Hero;