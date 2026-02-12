function Campaign() {

  const pageStyle = {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Segoe UI"
  };

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  };

  const buttonStyle = {
    background: "linear-gradient(90deg,#4f6cf7,#6f8dff)",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer"
  };

  const campaignItem = {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderRadius: "10px",
    background: "#f3f4ff"
  };

  const activeStatus = {
    background: "green",
    color: "white",
    padding: "4px 10px",
    borderRadius: "8px"
  };

  const pausedStatus = {
    background: "orange",
    color: "white",
    padding: "4px 10px",
    borderRadius: "8px"
  };

  return (
    <div style={pageStyle}>

      <h1 style={{ color: "#2d3a64" }}>Campaign Management</h1>

      {/* CREATE CAMPAIGN */}
      <div style={cardStyle}>
        <h3>Create New Campaign</h3>

        <input style={inputStyle} placeholder="Campaign Name" />
        <textarea style={inputStyle} placeholder="Description" />

        <button style={buttonStyle}>Create Campaign</button>
      </div>

      {/* ACTIVE CAMPAIGNS */}
      <div style={cardStyle}>
        <h3>Active Campaigns</h3>

        <div style={campaignItem}>
          <p>Summer Watch Sale</p>
          <span style={activeStatus}>Active</span>
        </div>

        <div style={{ ...campaignItem, marginTop: "10px" }}>
          <p>Winter Jacket Promo</p>
          <span style={pausedStatus}>Paused</span>
        </div>

      </div>

    </div>
  );
}

export default Campaign;
