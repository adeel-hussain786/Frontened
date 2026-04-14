import { useEffect, useState } from "react";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/analytics")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  if (!data) return <p style={{ padding: "20px" }}>Loading analytics...</p>;

  return (
    <div style={{ padding: "30px", background: "#f5f7fa", minHeight: "100vh" }}>
      
      <h2 style={{ marginBottom: "20px" }}>📊 Analytics Dashboard</h2>

      {/* Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px"
      }}>

        {/* Total */}
        <div style={cardStyle}>
          <h3>👥 Total Replies</h3>
          <p style={numberStyle}>{data.total}</p>
        </div>

        {/* Interested */}
        <div style={{ ...cardStyle, background: "#e8f8f0" }}>
          <h3>💰 Interested</h3>
          <p style={numberStyle}>{data.interested}</p>
        </div>

        {/* Not Interested */}
        <div style={{ ...cardStyle, background: "#fdecea" }}>
          <h3>❌ Not Interested</h3>
          <p style={numberStyle}>{data.notInterested}</p>
        </div>

        {/* Neutral */}
        <div style={{ ...cardStyle, background: "#fff8e6" }}>
          <h3>🤔 Neutral</h3>
          <p style={numberStyle}>{data.neutral}</p>
        </div>

      </div>

      {/* Conversion Section */}
      <div style={{
        marginTop: "40px",
        padding: "20px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
      }}>
        <h3>📈 Conversion Rate</h3>

        <p style={{ marginTop: "10px", fontSize: "18px" }}>
          {(data.total > 0
            ? ((data.interested / data.total) * 100).toFixed(1)
            : 0)}%
        </p>
      </div>

    </div>
  );
}

// ===============================
// 🎨 STYLES
// ===============================
const cardStyle = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
};

const numberStyle = {
  fontSize: "20px",
  fontWeight: "bold",
  marginTop: "10px",
};