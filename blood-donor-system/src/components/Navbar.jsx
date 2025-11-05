import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">HEART-2-VEIN</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/register">Become a Donor</Link></li>
          <li><Link to="/search">Find a Donor</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/signin">Sign In</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
