import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Campaign from "./pages/Campaign";
import ReplyMonitor from "./pages/ReplyMonitor";
import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";

function App() {

  const mainStyle = {
    minHeight: "85vh",
    background: "#f0fdf4",
    padding: "60px 80px"
  };

  return (
    <Router>

      <Navbar />

      <div style={mainStyle}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/campaign" element={<Campaign />} />
          <Route path="/replies" element={<ReplyMonitor />} />
          {/* <Route path="/settings" element={<Settings />} /> */}
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>

      <Footer />

    </Router>
  );
}

export default App;