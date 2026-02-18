import { useEffect, useState } from "react";

function WatchHistory() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchHistory")) || [];
    setHistory(saved);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Watch History</h2>

      {history.map((id, index) => (
        <iframe
          key={index}
          className="w-full aspect-video mb-4"
          src={`https://www.youtube.com/embed/${id}`}
          allowFullScreen
          title="history video"
        ></iframe>
      ))}
    </div>
  );
}

export default WatchHistory;
