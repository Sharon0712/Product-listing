import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import FilterPanel from "./components/FilterPanel";
import Navbar from "./components/Navbar";

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("price-asc");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch products from mock API
  const fetchData = async () => {
    try {
      const res = await axios.get("https://68e0dc4d93207c4b47959959.mockapi.io/products");
      setProducts(res.data);
      setFilteredProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Filter and sort whenever category or sort changes
  useEffect(() => {
    let updatedList = [...products];

    // Filter by category
    if (category !== "All") {
      updatedList = updatedList.filter((item) => item.category === category);
    }

    // Apply sorting
    updatedList = sortProducts(updatedList, sortOption);

    setFilteredProducts(updatedList);
  }, [category, sortOption, products]);

  // ✅ Sort function
  function sortProducts(list, option) {
    const sortedList = [...list];
    switch (option) {
      case "price-asc":
        return sortedList.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sortedList.sort((a, b) => b.price - a.price);
      case "rating-asc":
        return sortedList.sort((a, b) => a.rating - b.rating);
      case "rating-desc":
        return sortedList.sort((a, b) => b.rating - a.rating);
      default:
        return sortedList;
    }
  }

  // ✅ Search functionality
  const handleSearch = () => {
    const term = searchTerm.toLowerCase();
    const searched = products.filter((item) =>
      item.name.toLowerCase().includes(term)
    );
    setFilteredProducts(searched);
  };

  // ✅ Clear all filters
  const clearFilters = () => {
    setCategory("All");
    setSortOption("price-asc");
    setSearchTerm("");
    setFilteredProducts(products);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
      />

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 py-10 px-6 lg:px-12">
        {/* Sidebar */}
        <FilterPanel
          category={category}
          setCategory={setCategory}
          sortOption={sortOption}
          setSortOption={setSortOption}
          clearFilters={clearFilters}
        />

        {/* Divider (visible only on desktop) */}
        <div className="hidden lg:block w-px bg-gray-300 mx-4"></div>

        {/* Product Section */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Product List</h1>
          <ProductList products={filteredProducts} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;
