import "./Footer.css";
import logo from "../assets/logo.png";
import { FaTwitter, FaFacebook, FaYoutube, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      {/* TOP BAR */}
      <div className="footer-top">
        <div className="footer-brand">
          <img src={logo} alt="logo" />
          <h3>AI Sales Agent</h3>
        </div>

        <div className="footer-menu">
          <span>Dashboard</span>
          <span>Campaigns</span>
          <span>Settings</span>
        </div>
      </div>

      {/* COLUMNS */}
      <div className="footer-columns">

        <div>
          <h4>Quick Links</h4>
          <p>Dashboard</p>
          <p>Campaigns</p>
          <p>Settings</p>
        </div>

        <div>
          <h4>Resources</h4>
          <p>Documentation</p>
          <p>API Reference</p>
          <p>Support</p>
        </div>

        <div>
          <h4>Legal</h4>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Contact Us</p>
        </div>

        <div>
          <h4>Email</h4>
          <div className="socials">
            <FaTwitter />
            <FaFacebook />
            <FaYoutube />
            <FaLinkedin />
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 AI Sales Agent. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
