import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-section">

      <div className="welcome-left">
        <h1>Welcome back, Mark!</h1>
        <p>AI helps you manage marketing campaigns easily.</p>
      </div>

      <div className="welcome-right">
        <button className="analytics-btn">View Analytics</button>
      </div>

    </div>
  );
}

export default Welcome;
