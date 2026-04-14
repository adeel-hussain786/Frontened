import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {

  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nav = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 8%",
    background: "white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000
  };

  const logoStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontWeight: "700",
    fontSize: "20px",
    color: "#14532d"
  };

  const link = {
    textDecoration: "none",
    color: "#14532d",
    fontWeight: "500",
    fontSize: "15px"
  };

  const signupBtn = {
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#16a34a",
    color: "white",
    textDecoration: "none",
    fontWeight: "600"
  };

  const menuStyle = {
    display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
    flexDirection: isMobile ? "column" : "row",
    gap: "20px",
    alignItems: isMobile ? "flex-start" : "center",
    position: isMobile ? "absolute" : "static",
    top: isMobile ? "70px" : "auto",
    left: 0,
    width: isMobile ? "100%" : "auto",
    background: isMobile ? "white" : "transparent",
    padding: isMobile ? "20px 8%" : 0,
    boxShadow: isMobile ? "0 8px 20px rgba(0,0,0,0.08)" : "none"
  };

  return (
    <div style={{position:"relative"}}>
      <div style={nav}>

        {/* Logo */}
        <div style={logoStyle}>
          🤖 AI Sales Agent
        </div>

        {/* Hamburger */}
        {isMobile && (
          <div 
            style={{fontSize:"26px", cursor:"pointer"}}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </div>
        )}

        {/* Navigation */}
        <div style={menuStyle}>
          <Link style={link} to="/">Dashboard</Link>
          <Link style={link} to="/campaign">Campaign</Link>
          <Link style={link} to="/replies">Replies</Link>
          {/* <Link style={link} to="/settings">Settings</Link> */}
          <Link style={link} to="/analytics">Analytics</Link>
          <Link style={link} to="/login">Login</Link>
          <Link style={signupBtn} to="/signup">Signup</Link>
        </div>

      </div>
    </div>
  );
}

export default Navbar;