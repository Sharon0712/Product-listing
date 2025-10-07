import React, { useState } from "react";

function Navbar({ searchTerm, setSearchTerm, handleSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-500 to-purple-600 shadow-md px-6 py-4 flex flex-wrap justify-between items-center">
      {}
      <div className="flex items-center space-x-2">
        <span className="text-white text-2xl">🛒</span>
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          ShopEase
        </h1>
      </div>

      {}
      <button
        className="text-white text-2xl sm:hidden focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      {}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } sm:flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto mt-4 sm:mt-0`}
      >
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-white/70 focus:outline-none text-sm"
        />
        <button
          onClick={handleSearch}
          className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-md hover:bg-gray-100 transition duration-200"
        >
          Search
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
