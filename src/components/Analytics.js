import "./Analytics.css";
import { FaEnvelope, FaReply, FaChartLine, FaEye } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const data = [
  { day: "Mon", emails: 30 },
  { day: "Tue", emails: 50 },
  { day: "Wed", emails: 40 },
  { day: "Thu", emails: 60 },
  { day: "Fri", emails: 80 },
];

function Analytics() {
  return (
    <div className="analytics-section">

      <h2>Analytics Summary</h2>

      <div className="analytics-grid">

        <div className="analytics-card">
          <h4><FaEnvelope /> Emails Sent</h4>
          <p>100</p>
        </div>

        <div className="analytics-card">
          <h4><FaReply /> Replies Received</h4>
          <p>15</p>
        </div>

        <div className="analytics-card">
          <h4><FaChartLine /> Conversion Rate</h4>
          <p>8%</p>
        </div>

        <div className="analytics-card">
          <h4><FaEye /> Open Rate</h4>
          <p>35%</p>
        </div>

      </div>

      {/* CHART */}
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>

            {/* GRID */}
            <CartesianGrid strokeDasharray="3 3" />

            {/* X AXIS */}
            <XAxis dataKey="day" />

            {/* TOOLTIP */}
            <Tooltip />

            {/* GRADIENT */}
            <defs>
              <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6f8dff" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#4f6cf7" stopOpacity={0.6}/>
              </linearGradient>
            </defs>

            {/* BAR */}
            <Bar
              dataKey="emails"
              fill="url(#colorBar)"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default Analytics;
