function Message() {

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

  const chatBox = {
    height: "200px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    overflowY: "auto",
    marginBottom: "10px"
  };

  const input = {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    width: "80%"
  };

  const button = {
    padding: "10px 15px",
    borderRadius: "10px",
    border: "none",
    background: "#4f6cf7",
    color: "white",
    cursor: "pointer",
    marginLeft: "10px"
  };

  return (
    <div style={page}>

      <h1 style={{ color: "#2d3a64" }}>Messages</h1>

      <div style={card}>
        <h3>Reply Monitor</h3>

        <div style={chatBox}>
          <p><b>John:</b> Hi, price?</p>
          <p><b>You:</b> $599 with warranty.</p>
        </div>

        <div>
          <input style={input} placeholder="Type message..." />
          <button style={button}>Send</button>
        </div>
      </div>

    </div>
  );
}

export default Message;
