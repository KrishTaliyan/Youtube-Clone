import { useEffect, useState } from "react";

function SearchHistory() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("searchHistory")) || [];
    setHistory(saved);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Search History</h2>

      {history.map((item, index) => (
        <p key={index} className="bg-white p-2 mb-2 shadow rounded">
          {item}
        </p>
      ))}
    </div>
  );
}

export default SearchHistory;
