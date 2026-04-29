import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Visualization from "./pages/Visualization";
import Heatmap from "./pages/Heatmap";
import Prediction from "./pages/Prediction";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white">
        {/* Sidebar */}
        <Sidebar />

        {/* Right Side Layout */}
        <div className="flex-1 flex flex-col">
          {/* Top Navbar */}
          <Navbar />

          {/* Page Content */}
          <div className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/visualization" element={<Visualization />} />
              <Route path="/heatmap" element={<Heatmap />} />
              <Route path="/prediction" element={<Prediction />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
