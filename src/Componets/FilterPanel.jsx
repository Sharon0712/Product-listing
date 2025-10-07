import React from "react";

function FilterPanel({ category, setCategory, sortOption, setSortOption, clearFilters }) {
  return (
    <div className="filter-panel bg-white shadow-lg rounded-xl p-5 w-64">
      <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-5">
        Filters & Sorting
      </h2>

      {/* Category Filter */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Choose Category
        </label>
        <select
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Clothing">Clothing</option>
          <option value="Footwear">Footwear</option>
          <option value="Watches">Watches</option>
          <option value="Smartphone">Smartphone</option>
        </select>
      </div>

      {/* Sort Options */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Sort By
        </label>
        <select
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating-asc">Rating: Low → High</option>
          <option value="rating-desc">Rating: High → Low</option>
        </select>
      </div>

      {/* Clear Filter Button */}
      <button
        onClick={clearFilters}
        className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-2 rounded-md text-sm font-medium hover:opacity-90 transition duration-200"
      >
        Clear Filters
      </button>
    </div>
  );
}

export default FilterPanel;
