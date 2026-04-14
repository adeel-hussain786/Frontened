import { useState, useEffect, useRef } from "react";

function ReplyMonitor() {
  const [isMobile, setIsMobile] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");

  const chatBoxRef = useRef(null);

  // ===============================
  // RESPONSIVE
  // ===============================
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ===============================
  // FETCH CUSTOMERS
  // ===============================
  useEffect(() => {
    fetch("http://localhost:5000/api/customers")
      .then(res => res.json())
      .then(data => {
        setCustomers(data);
        if (data.length > 0) setSelectedCustomer(data[0]);
      });
  }, []);

  // ===============================
  // FETCH MESSAGES (NO AUTO INTERVAL)
  // ===============================
  const fetchMessages = async () => {
    if (!selectedCustomer) return;

    const res = await fetch(
      `http://localhost:5000/api/replies/${selectedCustomer.email}`
    );
    const data = await res.json();

    // 👇 Check scroll position BEFORE update
    const chatBox = chatBoxRef.current;
    const isNearBottom =
      chatBox.scrollHeight - chatBox.scrollTop - chatBox.clientHeight < 100;

    setMessages(data);

    // 👇 Scroll only if near bottom
    setTimeout(() => {
      if (isNearBottom) {
        chatBox.scrollTop = chatBox.scrollHeight;
      }
    }, 100);
  };

  useEffect(() => {
    fetchMessages();
  }, [selectedCustomer]);

  // ===============================
  // SEND MESSAGE (AUTO AI TRIGGER)
  // ===============================
  const sendReply = async () => {
    if (!reply || !selectedCustomer) return;

    await fetch("http://localhost:5000/api/simulate-reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: selectedCustomer.email,
        message: reply,
      }),
    });

    setReply("");

    // 🔥 Fetch updated messages
    fetchMessages();
  };

  // ===============================
  // STYLES
  // ===============================
  const page = { padding: "40px 5%" };

  const container = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "1fr 2fr",
    gap: "20px",
  };

  const card = {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
  };

  const leftMsg = {
    background: "#dcfce7",
    padding: "12px",
    borderRadius: "12px",
    margin: "10px 0",
    maxWidth: "75%",
  };

  const rightMsg = {
    background: "#16a34a",
    color: "white",
    padding: "12px",
    borderRadius: "12px",
    margin: "10px 0",
    marginLeft: "auto",
    maxWidth: "75%",
  };

  return (
    <div style={page}>
      <h2 style={{ color: "#14532d", marginBottom: "30px" }}>
        💬 Reply Monitor
      </h2>

      <div style={container}>

        {/* LEFT */}
        <div style={card}>
          <h4 style={{ marginBottom: "15px", color: "#14532d" }}>
            Customers
          </h4>

          {customers.map((cust, index) => (
            <div
              key={index}
              onClick={() => setSelectedCustomer(cust)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                marginBottom: "8px",
                background:
                  selectedCustomer?.email === cust.email
                    ? "#bbf7d0"
                    : "#f0fdf4",
              }}
            >
              {cust.name}
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div style={card}>
          <h4 style={{ marginBottom: "15px", color: "#14532d" }}>
            Conversation
          </h4>

          <div
            ref={chatBoxRef}
            style={{ maxHeight: "400px", overflowY: "auto" }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={msg.from === "user" ? leftMsg : rightMsg}
              >
                {msg.message}
              </div>
            ))}
          </div>

          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              borderRadius: "8px",
              border: "1px solid #bbf7d0",
            }}
            placeholder="Type reply..."
          />

          <button
            onClick={sendReply}
            style={{
              marginTop: "10px",
              background: "#16a34a",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "8px",
              width: "100%",
              fontWeight: "600",
            }}
          >
            Send Reply
          </button>
        </div>

      </div>
    </div>
  );
}

export default ReplyMonitor;