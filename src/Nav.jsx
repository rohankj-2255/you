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
        <Link to="/Pages"><li>Pages</li></Link>
        <Link to="/Reservation"><li>Reservation</li></Link>
        <Link to= "/Contact"><li>Contact</li></Link>
      </ul>

      <button className="nav-btn">
      <Link to="/Booktable"><li>Booktable</li></Link>
      </button>

    </nav>
  );
}

export default Navbar;