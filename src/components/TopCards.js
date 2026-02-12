import "./TopCards.css";
import { FaUpload, FaEnvelope, FaRobot } from "react-icons/fa";

function TopCards() {
  return (
    <div className="topcards">

      {/* CARD 1 */}
      <div className="card">
        <h3><FaUpload /> Upload Customer List</h3>

        <button className="blue-btn">Upload CSV File</button>

        <div className="table">
          <p>Adeel Hussain – Sent</p>
          <p>Abdul Sattar – Pending</p>
          <p>Yaqoob – Sent</p>
        </div>
      </div>

      {/* CARD 2 */}
      <div className="card">
        <h3><FaEnvelope /> Email Template</h3>

        <input placeholder="Subject" />
        <textarea placeholder="Message"></textarea>

        <button className="blue-btn">Save Template</button>
      </div>

      {/* CARD 3 */}
      <div className="card">
        <h3><FaRobot /> AI Query Input</h3>

        <textarea placeholder="Describe product..." />
        <button className="blue-btn">Send Query to AI</button>
      </div>

    </div>
  );
}

export default TopCards;
