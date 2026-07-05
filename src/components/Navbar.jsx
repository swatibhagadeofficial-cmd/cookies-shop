import { FaSearch, FaShoppingCart, FaUser, FaBars } from "react-icons/fa";
import "../styles/Navbar.css";
import logo from "../assets/images/logoU.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <img src={logo} alt="Viraj Foods" />
      </div>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-icons">
        <FaSearch />
        <FaShoppingCart />
        <FaUser />
      </div>

      <div className="menu-icon">
        <FaBars />
      </div>
    </header>
  );
}

export default Navbar;