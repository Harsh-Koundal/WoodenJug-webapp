import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getCartItems, clearCart } from "../utils/cartUtils";
import { createOrder } from "../utils/orderUtils";
import { ChevronLeft } from "lucide-react";
import axios from "axios";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form states
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    billingStreet: "",
    billingCity: "",
    billingState: "",
    billingZipCode: "",
    billingCountry: "",
    sameAsShipping: true,
    shippingStreet: "",
    shippingCity: "",
    shippingState: "",
    shippingZipCode: "",
    shippingCountry: "",
  });

  useEffect(() => {
    const loc = location;
    const checkoutItem = loc?.state?.checkoutItem;

    if (checkoutItem) {
      // Single-item checkout (from Product -> Order Now)
      setCartItems([checkoutItem]);
      return;
    }

    const items = getCartItems();
    if (items.length === 0) {
      navigate("/my-cart");
      return;
    }
    setCartItems(items);
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("");

    // Validate required fields
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError("Please fill in all required fields");
      return;
    }

    if (!formData.billingStreet.trim() || !formData.billingCity.trim() || !formData.billingState.trim()) {
      setError("Please fill in all billing address fields");
      return;
    }

    try {
      setLoading(true);
      const totals = calculateTotals();
      const customerName = `${formData.firstName} ${formData.lastName}`;

      const payload={
        items: cartItems,
        customerName: customerName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        billingStreet: formData.billingStreet,
        billingCity: formData.billingCity,
        billingState: formData.billingState,
        billingZipCode: formData.billingZipCode,
        billingCountry: formData.billingCountry,
        shippingName: customerName,
        shippingStreet: formData.sameAsShipping ? formData.billingStreet : formData.shippingStreet,
        shippingCity: formData.sameAsShipping ? formData.billingCity : formData.shippingCity,
        shippingState: formData.sameAsShipping ? formData.billingState : formData.shippingState,
        shippingZipCode: formData.sameAsShipping ? formData.billingZipCode : formData.shippingZipCode,
        shippingCountry: formData.sameAsShipping ? formData.billingCountry : formData.shippingCountry,
        subtotal: totals.subtotal,
        discount: 0,
        taxRate: 0.1,
        tax: totals.tax,
        shippingCost: 0,
        total: totals.total,
      };

      const res = await axios.post(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/api/orders/create`,payload);

      if (!res.data.success) {
      return setError("Failed to create order");
    }

    const newOrderId = res.data.order.orderNumber;

      if (!location?.state?.checkoutItem) {
      clearCart();
    }
    navigate(`/order-invoice/${newOrderId}`);
    } catch (err) {
      setError(err.message || "Failed to process checkout");
    } finally {
      setLoading(false);
    }
  };

  const { subtotal, tax, total } = calculateTotals();

  return (
    <div className="bg-charcoal text-white min-h-screen mt-10 lg:mt-24">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-16">
        {/* Header */}
        <div className="mb-12 flex items-center gap-4">
          <button
            onClick={() => navigate("/my-cart")}
            className="flex items-center gap-2 text-wjgold hover:text-wjgold/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Cart
          </button>
          <h1 className="text-4xl md:text-5xl tracking-widest uppercase font-light">
            Checkout
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="border border-wjgold/20 rounded-lg p-6 md:p-8 space-y-6">
                <h2 className="text-2xl tracking-widest uppercase font-light">
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Billing Address */}
              <div className="border border-wjgold/20 rounded-lg p-6 md:p-8 space-y-6">
                <h2 className="text-2xl tracking-widest uppercase font-light">
                  Billing Address
                </h2>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-textlight/80">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="billingStreet"
                    value={formData.billingStreet}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      City *
                    </label>
                    <input
                      type="text"
                      name="billingCity"
                      value={formData.billingCity}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      State *
                    </label>
                    <input
                      type="text"
                      name="billingState"
                      value={formData.billingState}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      name="billingZipCode"
                      value={formData.billingZipCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-textlight/80">
                      Country
                    </label>
                    <input
                      type="text"
                      name="billingCountry"
                      value={formData.billingCountry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border border-wjgold/20 rounded-lg p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="sameAsShipping"
                    name="sameAsShipping"
                    checked={formData.sameAsShipping}
                    onChange={handleInputChange}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="sameAsShipping" className="text-sm font-semibold text-textlight/80 cursor-pointer">
                    Shipping address same as billing
                  </label>
                </div>

                {!formData.sameAsShipping && (
                  <div className="space-y-4">
                    <h3 className="text-xl tracking-widest uppercase font-light">
                      Shipping Address
                    </h3>

                    <div>
                      <label className="block text-sm font-semibold mb-2 text-textlight/80">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="shippingStreet"
                        value={formData.shippingStreet}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-textlight/80">
                          City
                        </label>
                        <input
                          type="text"
                          name="shippingCity"
                          value={formData.shippingCity}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-textlight/80">
                          State
                        </label>
                        <input
                          type="text"
                          name="shippingState"
                          value={formData.shippingState}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-textlight/80">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          name="shippingZipCode"
                          value={formData.shippingZipCode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2 text-textlight/80">
                          Country
                        </label>
                        <input
                          type="text"
                          name="shippingCountry"
                          value={formData.shippingCountry}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-charcoal/50 border border-wjgold/20 rounded-lg focus:outline-none focus:border-wjgold/50 text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-wjgold text-midnight font-bold py-4 uppercase tracking-widest rounded-lg hover:bg-wjgold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Processing..." : "Continue to Review & Payment"}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="border border-wjgold/20 rounded-lg p-6 sticky top-24 space-y-6">
              <h2 className="text-xl tracking-widest uppercase font-light">
                Order Summary
              </h2>

              <div className="space-y-4 max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.cartItemId || item._id} className="flex justify-between text-sm pb-3 border-b border-wjgold/10">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-textlight/60">x{item.quantity}</p>
                    </div>
                    <p className="font-semibold text-wjgold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-wjgold/20">
                <div className="flex justify-between text-sm">
                  <span className="text-textlight/60">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-textlight/60">Tax (10%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-lg pt-3 border-t border-wjgold/20">
                  <span className="tracking-wide">Total</span>
                  <span className="text-2xl text-wjgold font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
