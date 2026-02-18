import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Player from "./pages/Player";
import SearchHistory from "./pages/SearchHistory";
import WatchHistory from "./pages/WatchHistory";

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen">

        {/* Top Navbar */}
        <Navbar />

        <div className="flex flex-1">

          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <div className="flex-1 bg-gray-100 p-4 overflow-y-auto">
            <Routes>

              {/* Home Page */}
              <Route path="/" element={<Home />} />

              {/* Video Player Page */}
              <Route path="/player/:id" element={<Player />} />

              {/* Search History Page */}
              <Route path="/search-history" element={<SearchHistory />} />

              {/* Watch History Page */}
              <Route path="/watch-history" element={<WatchHistory />} />

            </Routes>
          </div>

        </div>
      </div>
    </Router>
  );
}

export default App;
