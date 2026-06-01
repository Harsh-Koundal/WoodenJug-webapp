import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Loader2, AlertCircle, Grid3x3, List, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import axios from "axios";
import { addToCart } from "../utils/cartUtils";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [addingToCart, setAddingToCart] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef(null);

  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";
  const normalize = (str = "") => str.toLowerCase().replace(/[\s\-]+/g, " ").trim();

  const navigate = useNavigate();

  const categories = [
    { id: "all", label: "All Products" },
    { id: "cleaning consumables", label: "Cleaning Consumables" },
    { id: "personal protective equipment", label: "Personal Protective Equipment" },
    { id: "safety, signage & accessories", label: "Safety, Signage & Accessories" },
    { id: "paper & restroom supplies", label: "Paper & Restroom Supplies" },
    { id: "carts & material handling", label: "Carts & Material Handling" },
    { id: "mopping systems", label: "Mopping Systems" },
    { id: "dispensing & containers", label: "Dispensing & Containers" },
    { id: "waste management", label: "Waste Management" },
    { id: "floor care & maintenance", label: "Floor Care & Maintenance" },
    { id: "broom & brushes", label: "Broom & Brushes" },
    { id: "window & high-reach cleaning", label: "Window & High-Reach Cleaning" }
  ];

  // Check scroll position to show/hide arrows
  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  // Scroll function with smooth behavior
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });

      setTimeout(checkScroll, 400);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_BASEURL;

      const url = searchQuery
        ? `${baseUrl}/api/products/search`
        : `${baseUrl}/api/products`;

      const res = await axios.get(url, {
        params: searchQuery ? { search: searchQuery } : {},
      });

      const allProducts = res.data.products || res.data.data || [];
      setProducts(allProducts);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchQuery]);

  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam.toLowerCase());
    }
  }, [categoryParam]);

  useEffect(() => {
    if (
      activeCategory === "all" ||
      activeCategory === "all products" ||
      !activeCategory
    ) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        product =>
          normalize(product.category) === normalize(activeCategory)
      );
      setFilteredProducts(filtered);
    }
  }, [activeCategory, products]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);

    const newSearchParams = new URLSearchParams(location.search);
    if (categoryId === "all") {
      newSearchParams.delete("category");
    } else {
      newSearchParams.set("category", categoryId);
    }

    const newUrl = newSearchParams.toString()
      ? `${location.pathname}?${newSearchParams.toString()}`
      : location.pathname;

    window.history.pushState({}, "", newUrl);
  };

  const handleAddToCart = async (e, product) => {
    e.stopPropagation();
    setAddingToCart(product._id || product.id);

    try {
      await addToCart({
        _id: product._id || product.id,
        name: product.name,
        price: product.price,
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

  const handleSendQuery = (e, product) => {
    e.stopPropagation();
    navigate("/product-enquiry", { state: { product } });
  };

  const getCategoryCounts = () => {
    const counts = { all: products.length };

    products.forEach(product => {
      const cat = normalize(product.category);
      if (cat) {
        counts[cat] = (counts[cat] || 0) + 1;
      }
    });

    return counts;
  };

  const categoryCounts = getCategoryCounts();

  return (
    <div className="bg-black min-h-screen text-white font-sans antialiased">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Header */}
      <section className="relative pt-12 pb-16 px-6 md:px-24 border-b border-white/5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#C5A059]/30 rounded-full mb-8 backdrop-blur-sm bg-[#C5A059]/5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-[10px] font-medium text-[#C5A059] tracking-[0.3em]">CURATED SELECTION</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-none mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
              The Collection
            </h1>
            <p className="text-gray-400 max-w-xl text-base leading-relaxed">
              Exceptional craftsmanship designed for the modern architectural landscape.
              Each piece represents the perfect marriage of form and function.
            </p>
          </div>

          {/* View Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex border border-zinc-800 rounded-full overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 transition-all ${viewMode === "grid"
                  ? "bg-[#C5A059] text-black"
                  : "bg-transparent text-gray-400 hover:text-white"
                  }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 transition-all ${viewMode === "list"
                  ? "bg-[#C5A059] text-black"
                  : "bg-transparent text-gray-400 hover:text-white"
                  }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ENHANCED CATEGORY FILTER */}
      <section className="bg-black border-b border-zinc-900 sticky top-0 z-30 backdrop-blur-md bg-black/95">
        <div className=" mx-auto px-4 md:px-6 relative group">
          {/* Left Scroll Button */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-r-lg transition-all duration-300 hover:bg-zinc-900/50 group-hover:opacity-100"
              aria-label="Scroll categories left"
            >
              <ChevronLeft className="w-5 h-5 text-[#C5A059]" />
            </button>
          )}

          {/* Scrollable Categories Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-3 md:gap-4 overflow-x-auto hide-scrollbar py-4 px-12 md:px-16"
            style={{
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-3 rounded-full whitespace-nowrap font-medium text-sm tracking-wide transition-all duration-300 flex-shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-[#C5A059] text-black shadow-lg shadow-[#C5A059]/30 scale-105"
                    : "border border-zinc-700 text-gray-400 hover:border-[#C5A059] hover:text-[#C5A059] hover:bg-zinc-900/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Right Scroll Button */}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-l-lg transition-all duration-300 hover:bg-zinc-900/50 group-hover:opacity-100"
              aria-label="Scroll categories right"
            >
              <ChevronRight className="w-5 h-5 text-[#C5A059]" />
            </button>
          )}
        </div>

        {/* Hide scrollbar styling */}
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

      <section className="relative py-20">
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col justify-center items-center h-96 gap-6">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-zinc-900 border-t-[#C5A059] rounded-full animate-spin"></div>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm tracking-[0.2em] mb-2">LOADING COLLECTION</p>
              <p className="text-gray-600 text-xs">Please wait while we fetch the finest pieces</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex flex-col justify-center items-center h-96 gap-6 px-6 text-center max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
              <AlertCircle className="w-10 h-10 text-red-500/70" />
            </div>
            <div>
              <p className="text-red-400 text-sm font-medium mb-2">Unable to Load Products</p>
              <p className="text-gray-500 text-xs tracking-wider">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 border border-[#C5A059]/50 rounded-full text-xs tracking-widest text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300"
            >
              RETRY
            </button>
          </div>
        )}

        {/* Products Grid View */}
        {!loading && !error && viewMode === "grid" && (
          <div className="px-6 md:px-24">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 border border-zinc-800 rounded-2xl">
                <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-6">
                  <span className="text-4xl">📦</span>
                </div>
                <p className="text-gray-400 text-sm font-medium mb-2">No Products Found</p>
                <p className="text-gray-600 text-xs tracking-wider">
                  {searchQuery ? `Try adjusting your search for "${searchQuery}"` :
                    activeCategory !== "all" ? `No products in this category yet` :
                      "Check back soon for new arrivals"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 3xl:grid-cols-5 gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product._id || product.id}
                    className="group relative cursor-pointer bg-zinc-950 rounded-2xl overflow-hidden
border border-zinc-800
transition-all duration-500 ease-out
hover:-translate-y-2
hover:border-[#C5A059]/40
hover:shadow-[0_30px_60px_-15px_rgba(197,160,89,0.25)]"
                    onClick={() => navigate(`/product/${product._id || product.id}`)}
                    style={{ animationDelay: `${index * 50}ms` }}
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
                    </div>

                    {/* Product Info */}
                    <div className="p-5 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-sm font-medium text-white line-clamp-2 min-h-[2.5rem]">
                          {product.name}
                        </h3>

                        <div className="flex items-center gap-1.5">
                          <p className="text-gray-400 text-xs">{product.description}</p>
                        </div>
                      </div>

                      {/* Buttons Side by Side */}
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => handleAddToCart(e, product)}
                          disabled={addingToCart === (product._id || product.id)}
                          className="flex-1 py-3.5 bg-black text-[#C5A059] border border-[#C5A059]/30 rounded-lg text-xs font-medium hover:bg-[#C5A059] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {addingToCart === (product._id || product.id) ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Adding...
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4" />
                              Add to Cart
                            </>
                          )}
                        </button>

                        <button
                          onClick={(e) => handleSendQuery(e, product)}
                          className="flex-1 py-3.5 bg-[#C5A059] text-black rounded-lg text-xs font-medium hover:bg-[#C5A059]/90 transition-all duration-300"
                        >
                          
                          Send Query
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Products List View */}
        {!loading && !error && viewMode === "list" && (
          <div className="px-6 md:px-24 space-y-6">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 border border-zinc-800 rounded-2xl">
                <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-6">
                  <span className="text-4xl">📦</span>
                </div>
                <p className="text-gray-400 text-sm font-medium mb-2">No Products Found</p>
                <p className="text-gray-600 text-xs tracking-wider">
                  {searchQuery ? `Try adjusting your search for "${searchQuery}"` :
                    activeCategory !== "all" ? `No products in this category yet` :
                      "Check back soon for new arrivals"}
                </p>
              </div>
            ) : (
              filteredProducts.map((product, index) => (
                <div
                  key={product._id || product.id}
                  className="group relative flex flex-col md:flex-row gap-6 p-6 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300 cursor-pointer bg-zinc-950"
                  onClick={() => navigate(`/product/${product._id || product.id}`)}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {/* Image */}
                  <div className="relative w-full md:w-64 aspect-square overflow-hidden rounded-xl bg-white flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.tag && (
                      <div className="absolute top-3 right-3">
                        <span className="bg-[#C5A059] text-black text-[9px] font-black px-3 py-1.5 uppercase tracking-wider rounded-full shadow-lg">
                          {product.tag}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="text-xl font-medium text-white">
                        {product.name}
                      </h3>

                      <div className="flex items-center gap-1.5">
                        <p className="text-gray-400 text-xs">{product.description}</p>
                      </div>

                      {product.material && (
                        <p className="text-gray-400 text-sm">
                          {product.material}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        disabled={addingToCart === (product._id || product.id)}
                        className="flex-1 min-w-[200px] py-3.5 bg-black text-[#C5A059] border border-[#C5A059]/30 rounded-lg text-sm font-medium hover:bg-[#C5A059] hover:text-black transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {addingToCart === (product._id || product.id) ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Adding...
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            Add to Cart
                          </>
                        )}
                      </button>

                      <button
                        onClick={(e) => handleSendQuery(e, product)}
                        className="flex-1 min-w-[200px] py-3.5 bg-[#C5A059] text-black rounded-lg text-sm font-medium hover:bg-[#C5A059]/90 transition-all duration-300"
                      >
                        Send Query
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;