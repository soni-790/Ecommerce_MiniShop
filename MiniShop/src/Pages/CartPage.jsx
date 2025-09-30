import React from "react";
import { useCart } from "../context/CartContext";
import { Trash2 } from "lucide-react";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 shadow-md rounded-xl hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-gray-600">
                      ₹{item.price} x {item.quantity}
                    </p>

                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 bg-gray-200 text-lg font-semibold rounded-l hover:bg-gray-300"
                      >
                        –
                      </button>
                      <span className="px-4 py-1 border-t border-b text-lg">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 bg-gray-200 text-lg font-semibold rounded-r hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-gray-800 font-semibold mt-2">
                      Subtotal: ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                  title="Remove from cart"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <div className="w-full max-w-md p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <span>Total:</span>
                <span className="font-bold">₹{getCartTotal()}</span>
              </div>
              <button className="w-full bg-[#C6A355] text-white py-2 rounded-md hover:bg-[#B08D3C] transition-colors">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
