import { useState, useEffect } from "react";

function Campaign() {

  const [isMobile, setIsMobile] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [command, setCommand] = useState("");
  const [loading, setLoading] = useState(false);
  const [campaignResult, setCampaignResult] = useState(null);

  // RESPONSIVE
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // FETCH CUSTOMERS
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.log(err);
    }
  };

  // SEND CAMPAIGN
  const startCampaign = async () => {
    if (!command) {
      setCampaignResult({
        type: "error",
        text: "Please write a message."
      });
      return;
    }

    setLoading(true);
    setCampaignResult(null);

    try {
      const res = await fetch("http://localhost:5000/api/send-campaign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: command
        })
      });

      const data = await res.json();

      setCampaignResult({
        type: "success",
        text:
          data.mode === "single"
            ? `Email sent to ${data.user}`
            : `Campaign sent successfully (${data.sent} emails)`
      });

    } catch (err) {
      setCampaignResult({
        type: "error",
        text: "Error sending campaign."
      });
    }

    setLoading(false);
  };

  // STYLES (UNCHANGED)
  const page = { padding: "40px 5%" };

  const title = {
    color: "#14532d",
    fontWeight: "700",
    marginBottom: "30px"
  };

  const card = {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "900px",
    margin: "auto",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    marginBottom: "30px"
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #bbf7d0"
  };

  const button = {
    background: "#16a34a",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    width: "100%",
    fontWeight: "600",
    cursor: "pointer"
  };

  return (
    <div style={page}>
      <h2 style={title}>🤖 AI Campaign Execution</h2>

      <div style={card}>
        <h3 style={{ color: "#14532d", marginBottom: "15px" }}>
          Write Command To AI Agent
        </h3>

        <textarea
          style={{ ...input, height: "100px" }}
          placeholder="Example: Hello Adeel, we offer web development services..."
          value={command}
          onChange={(e) => setCommand(e.target.value)}
        />

        <button style={button} onClick={startCampaign}>
          {loading ? "Sending..." : "🚀 Start AI Campaign"}
        </button>

        {campaignResult && (
          <div style={{
            marginTop: "15px",
            padding: "8px 12px",
            borderRadius: "6px",
            background: campaignResult.type === "success" ? "#dcfce7" : "#fee2e2",
            color: campaignResult.type === "success" ? "#166534" : "#991b1b",
            fontSize: "14px",
            fontWeight: "500"
          }}>
            {campaignResult.text}
          </div>
        )}

        <div style={{ marginTop: "30px" }}>
          {!isMobile ? (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ padding: "12px", borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>Customer</th>
                  <th style={{ padding: "12px", borderBottom: "1px solid #e5e7eb", textAlign: "left" }}>Email</th>
                </tr>
              </thead>

              <tbody>
                {customers.map((c) => (
                  <tr key={c._id}>
                    <td style={{ padding: "12px" }}>{c.name}</td>
                    <td style={{ padding: "12px" }}>{c.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            customers.map((c) => (
              <div key={c._id} style={{
                background: "#f0fdf4",
                padding: "15px",
                borderRadius: "12px",
                marginBottom: "15px"
              }}>
                <div style={{ fontWeight: "600", color: "#14532d" }}>{c.name}</div>
                <div style={{ fontSize: "14px", margin: "5px 0" }}>{c.email}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Campaign;