function Setting() {

  const page = {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Segoe UI"
  };

  const card = {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    marginBottom: "20px"
  };

  const input = {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    width: "100%",
    marginBottom: "10px"
  };

  const button = {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#4f6cf7",
    color: "white",
    cursor: "pointer"
  };

  return (
    <div style={page}>

      <h1 style={{ color: "#2d3a64" }}>Settings</h1>

      {/* PROFILE */}
      <div style={card}>
        <h3>Profile Settings</h3>
        <input style={input} placeholder="Full Name" />
        <input style={input} placeholder="Email" />
        <button style={button}>Save Changes</button>
      </div>

      {/* NOTIFICATIONS */}
      <div style={card}>
        <h3>Notifications</h3>
        <label>
          <input type="checkbox" /> Email Alerts
        </label>
      </div>

    </div>
  );
}

export default Setting;
