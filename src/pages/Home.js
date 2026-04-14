import { Link } from "react-router-dom";

function Home() {

  const hero = {
    textAlign: "center",
    padding: "100px 20px"
  };

  const title = {
    fontSize: "48px",
    fontWeight: "700",
    color: "#14532d",
    marginBottom: "20px"
  };

  const subtitle = {
    fontSize: "20px",
    color: "#166534",
    marginBottom: "40px"
  };

  const button = {
    padding: "14px 30px",
    background: "#16a34a",
    color: "white",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "600"
  };

  return (
    <div style={hero}>
      <div style={title}>
        AI-Powered Sales Automation
      </div>

      <div style={subtitle}>
        Automatically send emails and let AI handle customer replies.
      </div>

      <Link style={button} to="/signup">
        Get Started
      </Link>
    </div>
  );
}

export default Home;