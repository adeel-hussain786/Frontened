import { useState } from "react";
import "./CampaignControl.css";

function CampaignControl() {
  const [progress, setProgress] = useState(20);

  const startCampaign = () => {
    if (progress < 100) {
      setProgress(progress + 10);
    }
  };

  const stopCampaign = () => {
    setProgress(0);
  };

  return (
    <div className="campaign-box">

      <h2>Campaign Control</h2>

      <div className="campaign-buttons">
        <button className="start-btn" onClick={startCampaign}>
          ▶ Start Campaign
        </button>

        <button className="stop-btn" onClick={stopCampaign}>
          ■ Stop Campaign
        </button>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: progress + "%" }}
          ></div>
        </div>
        <p>{progress} / 100 Emails Sent</p>
      </div>

    </div>
  );
}

export default CampaignControl;
