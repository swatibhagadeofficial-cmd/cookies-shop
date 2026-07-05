import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>Viraj Foods</h2>
          <p>
            Freshly baked cookies, toast, cream rolls, 
            made with premium ingredients and traditional recipes.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p><FaMapMarkerAlt /> Nagpur, Maharashtra</p>
          <p><FaPhoneAlt /> +91 9209311378</p>
          <p><FaEnvelope /> virajfoodsindia@gmail.com</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Viraj Foods. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;