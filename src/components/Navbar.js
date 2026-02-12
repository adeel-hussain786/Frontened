import "./Navbar.css";
import logo from "../assets/logo.png";
import avatar from "../assets/avatar.png";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">

      {/* LEFT */}
      <div className="nav-left">
        <img src={logo} alt="logo" className="logo" />
        <h2>AI Sales Agent</h2>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <Link to="/">Dashboard</Link>
        <Link to="/campaigns">Campaigns</Link>
        <Link to="/messages">Messages</Link>
        <Link to="/settings">Settings</Link>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <img src={avatar} alt="avatar" className="avatar" />
      </div>

    </div>
  );
}

export default Navbar;
