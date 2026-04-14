import { Link } from "react-router-dom";

function Signup() {

  const page = {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  };

  const card = {
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "400px"
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #bbf7d0"
  };

  const button = {
    width: "100%",
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer"
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={{color:"#14532d", marginBottom:"20px"}}>📝 Signup</h2>

        <input style={input} placeholder="Full Name" />
        <input style={input} placeholder="Email" />
        <input style={input} type="password" placeholder="Password" />

        <button style={button}>Create Account</button>

        <p style={{marginTop:"15px", textAlign:"center"}}>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;