function Settings() {

  const page = {
    padding: "40px 5%"
  };

  const card = {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "600px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)"
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #bbf7d0"
  };

  return (
    <div style={page}>
      <h2 style={{color:"#14532d", marginBottom:"30px"}}>⚙️ Settings</h2>

      <div style={card}>
        <input style={input} placeholder="Your Name" />
        <input style={input} placeholder="Email" />

        <button style={{background:"#16a34a",color:"white",padding:"12px",border:"none",borderRadius:"8px"}}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;