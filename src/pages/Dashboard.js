import { useState } from "react";

function Dashboard() {

  const [uploadMessage, setUploadMessage] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setUploadMessage("✅ Customers Uploaded Successfully!");
      } else {
        setUploadMessage("❌ Upload Failed");
      }

    } catch (error) {
      setUploadMessage("❌ Server Error");
    }
  };

  const page = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
    padding: "40px 5%"
  };

  const hero = {
    marginBottom: "50px",
    textAlign: "center"
  };

  const heroTitle = {
    fontSize: "36px",
    fontWeight: "700",
    color: "#14532d",
    marginBottom: "15px"
  };

  const heroSub = {
    fontSize: "16px",
    color: "#166534",
    maxWidth: "700px",
    margin: "auto",
    lineHeight: "1.6"
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
    gap: "25px",
    marginBottom: "40px"
  };

  const card = {
    background: "white",
    borderRadius: "16px",
    padding: "25px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
  };

  const heading = {
    color: "#14532d",
    marginBottom: "15px",
    fontWeight: "600"
  };

  const input = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #bbf7d0",
    marginBottom: "10px"
  };

  const buttonGreen = {
    background: "#16a34a",
    color: "white",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "500",
    cursor: "pointer"
  };

  const buttonRed = {
    background: "#ef4444",
    color: "white",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "500",
    cursor: "pointer"
  };

  return (
    <div style={page}>

      {/* HERO */}
      <div style={hero}>
        <div style={heroTitle}>
          Automate Your Sales Outreach with AI
        </div>
        <div style={heroSub}>
          AI Sales Agent automatically sends personalized emails,
          handles customer replies intelligently, and tracks campaign
          performance to help you close more deals efficiently.
        </div>
      </div>

      {/* TOP CARDS */}
      <div style={grid}>

        {/* UPDATED UPLOAD CARD */}
        <div style={card}>
          <h3 style={heading}>Upload Customer List</h3>

          <input
            type="file"
            accept=".csv"
            onChange={handleUpload}
            style={{ marginBottom: "10px" }}
          />

          {uploadMessage && (
            <div style={{
              marginTop: "10px",
              padding: "8px",
              borderRadius: "8px",
              background: "#dcfce7",
              color: "#14532d",
              fontWeight: "500"
            }}>
              {uploadMessage}
            </div>
          )}
        </div>

        {/* Email Template */}
        <div style={card}>
          <h3 style={heading}>Email Template</h3>
          <input placeholder="Subject" style={input} />
          <textarea placeholder="Message" style={{...input, height:"80px"}} />
          <button style={buttonGreen}>Save Template</button>
        </div>

        {/* AI Query Input */}
        <div style={card}>
          <h3 style={heading}>AI Query Input</h3>
          <textarea placeholder="Describe your campaign goal..." style={{...input, height:"80px"}} />
          <button style={buttonGreen}>Send Query to AI</button>
        </div>

      </div>

      {/* Campaign Control */}
      <div style={{...card, marginBottom:"40px"}}>
        <h3 style={heading}>Campaign Control</h3>
        <div style={{display:"flex", gap:"20px", flexWrap:"wrap"}}>
          <button style={{...buttonGreen, flex:1}}>Start Campaign</button>
          <button style={{...buttonRed, flex:1}}>Stop Campaign</button>
        </div>
        <div style={{marginTop:"15px", color:"#166534"}}>
          20 / 100 Emails Sent
        </div>
      </div>

      {/* Analytics */}
      <div style={grid}>
        <div style={card}>
          <h4 style={heading}>Emails Sent</h4>
          <h2 style={{color:"#16a34a"}}>100</h2>
        </div>

        <div style={card}>
          <h4 style={heading}>Replies Received</h4>
          <h2 style={{color:"#16a34a"}}>15</h2>
        </div>

        <div style={card}>
          <h4 style={heading}>Open Rate</h4>
          <h2 style={{color:"#16a34a"}}>35%</h2>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;