import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, Send } from "lucide-react";
import { getCartItems, removeFromCart, updateCartQuantity, clearCart } from "../utils/cartUtils";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Load cart items from localStorage
    setLoading(true);
    const items = getCartItems();
    setCartItems(items);
    setLoading(false);
  }, []);

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty < 1) return;

    const updatedCart = updateCartQuantity(cartItemId, newQty);
    setCartItems(updatedCart);
  };

  const removeItem = (cartItemId) => {
    const updatedCart = removeFromCart(cartItemId);
    setCartItems(updatedCart);
  };

  const handleSendQuery = () => {
    if (cartItems.length === 0) {
      setError("Cart is empty. Please add items before sending an inquiry.");
      return;
    }

    // Navigate to product enquiry page with cart items
    navigate("/product-enquiry", {
      state: {
        cartItems: cartItems,
        isCartQuery: true,
      },
    });
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      clearCart();
      setCartItems([]);
      setError("");
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#C5A059]/30 border-t-[#C5A059] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="tracking-widest text-[#C5A059] text-sm">LOADING CART…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <div className=" mx-auto px-4 md:px-6 py-8 md:py-16">
        {/* Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl tracking-widest uppercase font-light">
              Shopping Cart
            </h1>
            <p className="text-gray-400 mt-2">
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
            </p>
          </div>

          {cartItems.length > 0 && (
            <button
              onClick={handleClearCart}
              className="px-4 py-2 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors text-sm"
            >
              Clear Cart
            </button>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-sm">
            {error}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <ShoppingBag className="w-16 h-16 text-[#C5A059]/30 mb-4" />
            <h2 className="text-2xl tracking-widest uppercase font-light mb-4">
              Cart is Empty
            </h2>
            <p className="text-gray-400 mb-8">Add items to get started</p>
            <Link
              to="/products"
              className="px-6 py-3 bg-[#C5A059] text-black font-bold uppercase tracking-widest rounded-lg hover:bg-[#C5A059]/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartItemId}
                  className="border border-[#C5A059]/20 rounded-lg p-4 md:p-6 hover:border-[#C5A059]/40 transition-colors duration-300 bg-zinc-950"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 md:gap-6 items-start sm:items-center">
                    {/* Image */}
                    <div className="sm:col-span-1">
                      <div className="aspect-square border border-[#C5A059]/20 rounded-lg overflow-hidden bg-white">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Details */}
                    <div className="sm:col-span-2 space-y-2">
                      <h3 className="text-lg font-semibold tracking-wide">{item.name}</h3>
                      {item.material && (
                        <p className="text-sm text-gray-400">
                          Material: <span className="text-[#C5A059]">{item.material}</span>
                        </p>
                      )}
                      
                    </div>

                    {/* Quantity & Actions */}
                    <div className="sm:col-span-1 space-y-3">
                      {/* Quantity Selector */}
                      <div className="flex border border-[#C5A059]/30 rounded-lg overflow-hidden w-fit">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="px-3 py-2 hover:bg-[#C5A059]/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 border-l border-r border-[#C5A059]/30 font-semibold min-w-12 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-[#C5A059]/10 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeItem(item.cartItemId)}
                        className="w-full flex items-center justify-center gap-2 p-2 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors text-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Panel */}
            <div className="lg:col-span-1">
              <div className="border border-[#C5A059]/20 rounded-lg p-6 sticky top-8 space-y-6 bg-zinc-950">
                <h2 className="text-xl tracking-widest uppercase font-light">
                  Cart Summary
                </h2>

                {/* Item Count */}
                <div className="space-y-3 py-4 border-y border-[#C5A059]/20">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Items</span>
                    <span className="font-semibold text-[#C5A059]">
                      {cartItems.reduce((total, item) => total + item.quantity, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Products</span>
                    <span className="font-semibold">{cartItems.length}</span>
                  </div>
                </div>

                {/* Send Query Button */}
                <button
                  onClick={handleSendQuery}
                  className="w-full bg-[#C5A059] text-black font-bold py-4 uppercase tracking-widest rounded-lg hover:bg-[#C5A059]/90 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  Send Query
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Send an inquiry about these products and get personalized assistance
                </p>

                <Link
                  to="/products"
                  className="block text-center py-3 border border-[#C5A059] text-[#C5A059] font-semibold uppercase tracking-widest rounded-lg hover:bg-[#C5A059]/10 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;