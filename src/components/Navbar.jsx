function Navbar() {
  return (
    <div className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      
      <h1 className="text-xl font-bold text-red-600">
        YouTube Clone
      </h1>

      <input
        type="text"
        placeholder="Search videos..."
        className="border px-3 py-1 rounded w-96"
      />

      <button className="bg-red-500 text-white px-4 py-1 rounded">
        Search
      </button>
    </div>
  );
}

export default Navbar;
