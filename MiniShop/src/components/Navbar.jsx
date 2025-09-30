import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { ShoppingCart } from "lucide-react";

const Navbar = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems ? getTotalItems() : 0;

  const location = useLocation();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center gap-2">
  <ShoppingCart className="w-7 h-7" />
  <span>MiniShop</span>
</Link>


      <div className="flex items-center space-x-6">
        <Link
          to="/"
          className={`hover:text-black transition ${
            location.pathname === "/" ? "text-black font-semibold" : "text-gray-600"
          }`}
        >
          Products
        </Link>

        <Link to="/cart" className="relative">
          <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-black transition" />
          {getTotalItems() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
              {getTotalItems()}
            </span>
          )}
          <span className="cart-count">{getTotalItems()}</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
