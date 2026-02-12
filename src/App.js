import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./pages/Dashboard";
import Campaign from "./pages/Campaign";
import Setting from "./pages/Setting";
import Message from "./pages/Message";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout Wrapper */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="campaigns" element={<Campaign />} />
          <Route path="messages" element={<Message />} />
          <Route path="settings" element={<Setting />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
