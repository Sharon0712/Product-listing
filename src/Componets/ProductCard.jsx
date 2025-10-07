import React from "react";
import { Star } from "lucide-react"; // using lucide-react for icons (available in React env)

function ProductCard({ product }) {
  // Function to render star icons dynamically
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />);
    }
    if (halfStar) stars.push(<Star key="half" className="w-4 h-4 text-yellow-300 opacity-70" />);
    return stars;
  };

  return (
    <div
      key={product.id}
      className="bg-white shadow-md rounded-xl overflow-hidden flex flex-col items-center p-4 transform hover:scale-105 hover:shadow-xl transition-all duration-300"
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-contain mb-3"
      />

      {/* Category */}
      <h3 className="text-xs uppercase text-gray-400 tracking-wider mb-1">
        {product.category}
      </h3>

      {/* Name */}
      <h2 className="text-lg font-semibold text-gray-800 text-center mb-1">
        {product.name}
      </h2>

      {/* Rating */}
      <div className="flex items-center justify-center mb-2">
        {renderStars(product.rating)}
        <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
      </div>

      {/* Price */}
      <p className="text-lg font-bold text-blue-600 mb-3">₹{product.price}</p>

      {/* Add to Cart Button */}
      <button
        onClick={() => console.log(`🛒 Item added to cart: ${product.name}`)}
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium py-2 rounded-md hover:opacity-90 transition duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
