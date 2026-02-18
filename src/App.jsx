import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Player from "./pages/Player";

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen">

        <Navbar />

        <div className="flex flex-1">
          <Sidebar />

          <div className="flex-1 bg-gray-100 p-4 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/player/:id" element={<Player />} />
            </Routes>
          </div>

        </div>
      </div>
    </Router>
  );
}

export default App;
