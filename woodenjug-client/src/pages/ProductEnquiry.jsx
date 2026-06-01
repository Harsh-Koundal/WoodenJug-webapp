import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Loader2, ArrowLeft, Check, AlertCircle, Package, Zap, Shield } from "lucide-react";

const ProductEnquiry = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;
  const cartItems = state?.cartItems;
  const isCartQuery = state?.isCartQuery;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    quantity: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  if (!product && !cartItems) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-500/70" />
          </div>
          <p className="text-red-400 text-lg font-medium mb-2">Invalid Product</p>
          <p className="text-gray-500 text-sm mb-8">The product information could not be found.</p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-[#C5A059] text-black rounded-lg font-medium hover:bg-[#C5A059]/90 transition-all"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validate required fields
    if (!form.name || !form.email) {
      setError("Name and email are required.");
      setLoading(false);
      return;
    }

    try {
      const payload = isCartQuery
        ? {
            ...form,
            enquiryType: "CART",
            products: cartItems.map((item) => ({
              productId: item._id || item.id,
              name: item.name,
              image: item.image,
              quantity: item.quantity,
              option: item.option || null,
              material: item.material || null,
            })),
          }
        : {
            ...form,
            enquiryType: "SINGLE",
            productId: product._id || product.id,
            productName: product.name,
            productImage: product.image,
            productCategory: product.category,
            productMaterial: product.material || null,
            productSKU: product.sku || null,
            productStock: product.stock || null,
            productDescription: product.description,
          };

      await axios.post(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/api/enquiry`,
        payload
      );

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        quantity: "",
        message: "",
      });

      setTimeout(() => navigate("/products"), 3000);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to send enquiry. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased min-h-screen">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative border-b border-white/5 sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center gap-4">
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm tracking-widest">BACK</span>
          </button>
          <div className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/50 to-transparent"></div>
          <span className="text-xs text-[#C5A059] tracking-widest font-medium">
            {isCartQuery ? "CART INQUIRY" : "PRODUCT ENQUIRY"}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Product/Cart Details Section */}
          <div className="space-y-8">
            {isCartQuery ? (
              // Cart Items Display
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-6">Your Cart Items</h2>
                {cartItems.map((item, index) => (
                  <div
                    key={index}
                    className="border border-zinc-800 rounded-lg p-4 bg-zinc-950"
                  >
                    <div className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg bg-white"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-white">{item.name}</h3>
                        <p className="text-sm text-gray-400 mt-1">
                          Quantity: <span className="text-[#C5A059]">{item.quantity}</span>
                        </p>
                        {item.material && (
                          <p className="text-sm text-gray-400">
                            Material: <span className="text-[#C5A059]">{item.material}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Single Product Display
              <>
                {/* Product Image */}
                <div className="relative group overflow-hidden rounded-2xl bg-white aspect-square border border-zinc-800">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {product.tag && (
                    <div className="absolute top-6 right-6">
                      <span className="bg-[#C5A059] text-black text-xs font-bold px-4 py-2 rounded-full tracking-wider">
                        {product.tag}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                  <div>
                    <span className="text-xs text-[#C5A059] tracking-widest font-medium mb-2 block">
                      PRODUCT DETAILS
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                      {product.name}
                    </h1>
                    <p className="text-gray-400 text-lg leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Product Specifications */}
                  <div className="space-y-4 pt-6 border-t border-zinc-800">
                    <h3 className="text-sm font-semibold tracking-widest text-white">
                      SPECIFICATIONS
                    </h3>

                    <div className="grid grid-cols-2 gap-6">
                      {product.material && (
                        <div>
                          <p className="text-xs text-gray-500 tracking-widest mb-2">
                            MATERIAL
                          </p>
                          <p className="text-sm text-white font-medium">{product.material}</p>
                        </div>
                      )}

                      {product.category && (
                        <div>
                          <p className="text-xs text-gray-500 tracking-widest mb-2">
                            CATEGORY
                          </p>
                          <p className="text-sm text-white font-medium">{product.category}</p>
                        </div>
                      )}

                      {product.sku && (
                        <div>
                          <p className="text-xs text-gray-500 tracking-widest mb-2">SKU</p>
                          <p className="text-sm text-white font-medium">{product.sku}</p>
                        </div>
                      )}

                      {product.stock !== undefined && (
                        <div>
                          <p className="text-xs text-gray-500 tracking-widest mb-2">
                            AVAILABILITY
                          </p>
                          <p className="text-sm text-white font-medium">
                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  {product.features && product.features.length > 0 && (
                    <div className="space-y-4 pt-6 border-t border-zinc-800">
                      <h3 className="text-sm font-semibold tracking-widest text-white">
                        KEY FEATURES
                      </h3>
                      <ul className="space-y-3">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="text-[#C5A059] mt-1">✓</span>
                            <span className="text-sm text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Trust Badges */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800">
                    <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                      <Shield className="w-5 h-5 text-[#C5A059]" />
                      <div>
                        <p className="text-xs text-gray-500">Quality</p>
                        <p className="text-xs font-semibold text-white">ISO Certified</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                      <Package className="w-5 h-5 text-[#C5A059]" />
                      <div>
                        <p className="text-xs text-gray-500">Delivery</p>
                        <p className="text-xs font-semibold text-white">Fast Ship</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800">
                      <Zap className="w-5 h-5 text-[#C5A059]" />
                      <div>
                        <p className="text-xs text-gray-500">Support</p>
                        <p className="text-xs font-semibold text-white">24/7 Help</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Enquiry Form Section */}
          <div className="relative">
            <div className="sticky top-24 space-y-6">
              {/* Form Card */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {isCartQuery ? "Cart Inquiry" : "Send Product Enquiry"}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {isCartQuery
                      ? "Get in touch for bulk orders, custom requirements, or additional information about your cart items."
                      : "Get in touch for bulk orders, custom requirements, or additional information."}
                  </p>
                </div>

                {success ? (
                  <div className="space-y-6 py-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 mx-auto">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <div>
                      <p className="text-green-400 font-semibold mb-2">
                        Enquiry Sent Successfully!
                      </p>
                      <p className="text-gray-400 text-sm">
                        Thank you for your interest. Our team will contact you shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => navigate("/products")}
                      className="w-full py-3 bg-[#C5A059]/10 hover:bg-[#C5A059] text-[#C5A059] hover:text-black border border-[#C5A059] rounded-lg font-medium transition-all duration-300"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        FULL NAME *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        placeholder="Your full name"
                        required
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors disabled:opacity-50"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        placeholder="you@company.com"
                        required
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors disabled:opacity-50"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        PHONE NUMBER
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        placeholder="+1 (555) 123-4567"
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors disabled:opacity-50"
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        COMPANY NAME
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        placeholder="Your organization"
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors disabled:opacity-50"
                      />
                    </div>

                    {/* Quantity */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        ESTIMATED QUANTITY
                      </label>
                      <input
                        name="quantity"
                        type="number"
                        value={form.quantity}
                        placeholder="e.g., 500 units"
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors disabled:opacity-50"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-2 tracking-widest">
                        MESSAGE / SPECIAL REQUIREMENTS
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        rows="4"
                        placeholder="Tell us about your specific needs, timeline, or any custom requirements..."
                        onChange={handleChange}
                        disabled={loading}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#C5A059] transition-colors resize-none disabled:opacity-50"
                      />
                    </div>

                    {/* Error Message */}
                    {error && (
                      <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                        <p className="text-red-400 text-sm">{error}</p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[#C5A059] text-black rounded-lg font-bold tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          SENDING ENQUIRY...
                        </>
                      ) : (
                        "SEND ENQUIRY"
                      )}
                    </button>

                    {/* Disclaimer */}
                    <p className="text-xs text-gray-500 text-center">
                      We'll respond within 24 hours during business days.
                    </p>
                  </form>
                )}
              </div>

              {/* Info Card */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-4">
                <p className="text-xs font-semibold text-[#C5A059] tracking-widest">
                  WHY CHOOSE US?
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[#C5A059] font-bold mt-1">✓</span>
                    <span className="text-sm text-gray-400">Dedicated B2B support team</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C5A059] font-bold mt-1">✓</span>
                    <span className="text-sm text-gray-400">
                      Bulk pricing and custom solutions
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C5A059] font-bold mt-1">✓</span>
                    <span className="text-sm text-gray-400">
                      Fast delivery and logistics support
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C5A059] font-bold mt-1">✓</span>
                    <span className="text-sm text-gray-400">
                      ISO certified and compliant products
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductEnquiry;