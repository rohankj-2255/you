import "./Nav.css";
 import { Link } from "react-router-dom";
const Navbar = ()  => {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>🍽️ Foodie Gor</h2>
      </div>

      <ul className="nav-menu">
        
        
        <Link to="/"><li>Home</li></Link>
        <Link to="/Menu"><li>Menu</li></Link>
        <li>Pages</li>
        <li>Reservation</li>
        <li>Contact</li>
      </ul>

      <button className="nav-btn">
        Book Table
      </button>

    </nav>
  );
}

export default Navbar;