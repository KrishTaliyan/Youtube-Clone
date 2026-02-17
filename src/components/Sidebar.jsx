function Sidebar() {
  return (
    <div className="w-60 bg-white shadow-md p-4">
      
      <ul className="space-y-4">
        <li className="font-semibold hover:text-red-500 cursor-pointer">
          Home
        </li>
        <li className="hover:text-red-500 cursor-pointer">
          Trending
        </li>
        <li className="hover:text-red-500 cursor-pointer">
          Subscriptions
        </li>
        <li className="hover:text-red-500 cursor-pointer">
          Library
        </li>
      </ul>

    </div>
  );
}

export default Sidebar;
