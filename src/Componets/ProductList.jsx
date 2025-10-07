import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, loading }) {
  if (loading) {
    return (
      <div className="text-center py-10 text-blue-500 font-medium text-lg animate-pulse">
        Loading products...
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <p className="text-gray-500 mt-10 text-center text-lg font-medium">
        😕 No products found. Try a different search or filter.
      </p>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-4
                 transition-all duration-500 ease-in-out"
    >
      {products.map((product) => (
        <div
          key={product.id}
          className="transform hover:scale-105 transition-transform duration-300"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
