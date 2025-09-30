import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl 
      transition-all duration-300 transform hover:-translate-y-1">
    
      {product.discountPercentage > 0 && (
        <div className="absolute top-4 left-4 z-10 bg-[#f03e0d] text-white px-3 py-1 rounded-full 
          text-sm font-semibold shadow-md">
          {Math.round(product.discountPercentage)}% OFF
        </div>
      )}

      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{product.title}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{product.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-[rgb(248,140,8)]">₹{product.price}</span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ₹{Math.round(product.price * (100 / (100 - product.discountPercentage)))}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-[rgb(146,71,10)] text-white px-4 py-2.5 rounded-full text-sm font-medium
            hover:bg-[#ba830b] transition-all duration-300 transform hover:scale-105 
            flex items-center justify-center gap-2"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
            />
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
