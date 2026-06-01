import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, ShoppingCart, Send, ChevronRight, Star, TrendingUp, Loader2 } from "lucide-react";
import { FACILITY_TYPES, getFacilityProducts, getFacilityCategories, getCategoryProductCount } from "../components/facilities.js";
import { addToCart } from "../utils/cartUtils";

const Facility = () => {
  const { facilitySlug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [addingToCart, setAddingToCart] = useState(null);

  const facility = FACILITY_TYPES[facilitySlug];

  if (!facility) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-gray-400 mb-8">The facility you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate("/facilities")}
            className="px-6 py-3 bg-[#C5A059] text-black rounded-lg font-medium hover:bg-white transition-all"
          >
            Back to Facilities
          </button>
        </div>
      </div>
    );
  }

  const facilityProducts = getFacilityProducts(facilitySlug);
  const categories = getFacilityCategories(facilitySlug);
  const filteredProducts = selectedCategory
    ? facilityProducts.filter(p => p.category === selectedCategory)
    : facilityProducts;

  // Handle Add to Cart - Fixed to use cartUtils
  const handleAddToCart = async (e, product) => {
    e.stopPropagation();
    setAddingToCart(product._id || product.slug);

    try {
      await addToCart({
        _id: product._id || product.slug,
        name: product.name,
        price: product.price || 0,
        image: product.image,
        material: product.material,
        quantity: 1,
      });

      setTimeout(() => {
        setAddingToCart(null);
      }, 1000);
    } catch (error) {
      console.error("Error adding to cart:", error);
      setAddingToCart(null);
    }
  };

  // Handle Send Query
  const handleSendQuery = (e, product) => {
    e.stopPropagation();
    navigate("/product-enquiry", { state: { product } });
  };

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
      </div>

      {/* HERO SECTION */}
      <section className="relative px-6 lg:px-24 py-20 md:py-32 border-b border-white/5">
        <div className="max-w-8xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Icon */}
              <div className="mb-8 inline-block">
                <img
                  src={facility.icon}
                  alt={facility.title}
                  className="w-20 h-20 opacity-90"
                  style={{ filter: "brightness(0) saturate(100%) invert(70%)" }}
                />
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
                {facility.title}
              </h1>

              {/* Accent Line */}
              <div className="w-20 h-1.5 bg-gradient-to-r from-[#C5A059] to-transparent mb-8 rounded-full"></div>

              {/* Description */}
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                {facility.description}
              </p>

              <p className="text-gray-400 leading-relaxed mb-10">
                {facility.longDescription}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-8 mb-10">
                <div>
                  <p className="text-3xl font-bold text-[#C5A059]">{facilityProducts.length}</p>
                  <p className="text-gray-400 text-sm mt-1">Products</p>
                </div>
                <div className="w-px h-12 bg-white/10"></div>
                <div>
                  <p className="text-3xl font-bold text-[#C5A059]">{categories.length}</p>
                  <p className="text-gray-400 text-sm mt-1">Categories</p>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  const targetCategory = selectedCategory || categories[0] || "all";
                  navigate(`/products?category=${encodeURIComponent(targetCategory)}`);
                }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#C5A059] text-black rounded-lg font-semibold hover:bg-white transition-all duration-300 group"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right - Benefits */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-widest text-[#C5A059] mb-6">
                WHY THIS SOLUTION
              </h3>
              {facility.benefits && facility.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg border border-zinc-800 bg-zinc-900/30 hover:border-[#C5A059]/30 transition-all"
                >
                  <Star className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-medium">{benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      {categories.length > 0 && (
        <section className="relative px-6 lg:px-24 py-12 border-b border-white/5 top-0 z-20 bg-black/90 backdrop-blur">
          <div className="max-w-8xl mx-auto">
            <h3 className="text-sm font-semibold tracking-widest text-[#C5A059] mb-4">
              FILTER BY CATEGORY
            </h3>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-2.5 rounded-full whitespace-nowrap font-medium text-sm tracking-wide transition-all flex-shrink-0 ${
                  selectedCategory === null
                    ? "bg-[#C5A059] text-black"
                    : "border border-zinc-700 text-gray-400 hover:border-[#C5A059] hover:text-[#C5A059]"
                }`}
              >
                All ({facilityProducts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2.5 rounded-full whitespace-nowrap font-medium text-sm tracking-wide transition-all flex-shrink-0 ${
                    selectedCategory === cat
                      ? "bg-[#C5A059] text-black"
                      : "border border-zinc-700 text-gray-400 hover:border-[#C5A059] hover:text-[#C5A059]"
                  }`}
                >
                  {cat} ({getCategoryProductCount(facilitySlug, cat)})
                </button>
              ))}
            </div>
          </div>
          <style>{`
            .hide-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
        </section>
      )}

      {/* PRODUCTS GRID */}
      <section className="relative px-6 lg:px-24 py-20">
        <div className="max-w-8xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-sm font-semibold tracking-widest text-[#C5A059] mb-3">
              CURATED SOLUTIONS
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              {selectedCategory ? selectedCategory : "Featured Products"}
            </h3>
            <p className="text-gray-400 max-w-2xl">
              {filteredProducts.length} premium products tailored for {facility.title.toLowerCase()}
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.slug || product._id}
                  className="group relative cursor-pointer bg-zinc-950 rounded-2xl overflow-hidden
border border-zinc-800
transition-all duration-500 ease-out
hover:-translate-y-2
hover:border-[#C5A059]/40
hover:shadow-[0_30px_60px_-15px_rgba(197,160,89,0.25)]"
                  onClick={() => navigate(`/product/${product.slug || product._id}`)}
                  style={{ animation: `slideUp 0.5s ease-out ${index * 50}ms both` }}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden bg-white rounded-xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover
transition-transform duration-700 ease-out
group-hover:scale-110 group-hover:rotate-[0.5deg]"
                    />

                    {/* Tag */}
                    {product.tag && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-[#C5A059] text-black text-[9px] font-black px-3 py-1.5 uppercase tracking-wider rounded-full shadow-lg">
                          {product.tag}
                        </span>
                      </div>
                    )}

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span className="text-xs font-semibold text-[#C5A059]">FEATURED</span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 space-y-4">
                    {/* Category Badge */}
                    <div className="inline-block">
                      <span className="text-xs font-semibold text-[#C5A059] bg-[#C5A059]/10 px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-white line-clamp-2 min-h-[2.5rem]">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 text-sm line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Buttons Side by Side */}
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={addingToCart === (product.slug || product._id)}
                        className="flex-1 py-3 bg-black text-[#C5A059] border border-[#C5A059]/30 rounded-lg text-xs font-medium hover:bg-[#C5A059] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {addingToCart === (product.slug || product._id) ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Adding...
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            Add
                          </>
                        )}
                      </button>

                      <button
                        onClick={(e) => handleSendQuery(e, product)}
                        className="flex-1 py-3 bg-[#C5A059] text-black rounded-lg text-xs font-medium hover:bg-[#C5A059]/90 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        Send Query
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-6 mx-auto">
                <span className="text-4xl">📦</span>
              </div>
              <p className="text-gray-400 text-lg mb-2">No products found in this category</p>
              <p className="text-gray-600 text-sm">Try selecting a different category or check back later</p>
            </div>
          )}
        </div>
      </section>

      {/* ADDITIONAL INFO SECTION */}
      <section className="relative px-6 lg:px-24 py-20 border-t border-white/5">
        <div className="max-w-8xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 3xl:gap-24">
            {/* Info Card 1 */}
            <div className="p-8 3xl:p-16 border border-zinc-800 rounded-2xl hover:border-[#C5A059]/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Quality Assured</h4>
              <p className="text-gray-400 text-sm">
                All products meet international quality standards and are tested for durability and performance.
              </p>
            </div>

            {/* Info Card 2 */}
            <div className="p-8 border border-zinc-800 rounded-2xl hover:border-[#C5A059]/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-4">
                <ChevronRight className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Expert Support</h4>
              <p className="text-gray-400 text-sm">
                Our team provides personalized recommendations based on your specific facility needs.
              </p>
            </div>

            {/* Info Card 3 */}
            <div className="p-8 border border-zinc-800 rounded-2xl hover:border-[#C5A059]/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Bulk Solutions</h4>
              <p className="text-gray-400 text-sm">
                Specialized pricing and delivery options available for bulk orders and ongoing contracts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative px-6 lg:px-24 py-20 border-t border-white/5">
        <div className="max-w-8xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 3xl:text-6xl">Ready to Upgrade Your Facility?</h2>
          <p className="text-gray-400 mb-10 3xl:text-2xl">
            Get personalized support from our team. Send us your requirements and we'll provide tailored solutions.
          </p>
          <button
            onClick={() => navigate("/contact-us")}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#C5A059] text-black rounded-lg font-semibold hover:bg-white transition-all duration-300 group 3xl:p-7 3xl:text-xl"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Facility;