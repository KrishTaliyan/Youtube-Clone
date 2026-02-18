import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim() !== "") {

      // Save search history
      let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
      history.unshift(search);
      history = [...new Set(history)].slice(0, 10); // unique + max 10
      localStorage.setItem("searchHistory", JSON.stringify(history));

      navigate(`/?search=${search}`);
      setSearch("");
    }
  };

  return (
    <div className="bg-white shadow-md px-6 py-3 flex justify-between items-center">

      <h1 className="text-xl font-bold text-red-600">
        YouTube Clone
      </h1>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search videos..."
          className="border px-3 py-1 rounded w-96"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Search
        </button>
      </div>

    </div>
  );
}

export default Navbar;
