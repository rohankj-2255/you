import "./Nav.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>🍽️ Gourmet</h2>
      </div>

      <ul className="nav-menu">
        <li>Home</li>
        <li>Menu</li>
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