
import Welcome from "../components/Welcome";
import TopCards from "../components/TopCards";
import CampaignControl from "../components/CampaignControl";
import Analytics from "../components/Analytics";

import ReplyMonitor from "../components/ReplyMonitor";

function Dashboard() {
  return (
    <div className="dashboard">
    
      <Welcome />
      <TopCards />
      <CampaignControl />
      <ReplyMonitor/>
      <Analytics />
     
    </div>
  );
}

export default Dashboard;
