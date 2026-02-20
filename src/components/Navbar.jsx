import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Asset Manager</h1>

      <div className="flex gap-6">
        <Link className="hover:text-blue-400 transition" to="/">Home</Link>
        <Link className="hover:text-blue-400 transition" to="/create">Create Asset</Link>
        <Link className="hover:text-blue-400 transition" to="/assets">My Assets</Link>
      </div>
    </div>
  );
}