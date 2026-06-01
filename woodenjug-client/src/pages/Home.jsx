import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft, ChevronRight, ShoppingBag,
  ArrowRight,
  ShieldCheckIcon,
  Clock10Icon,
  PersonStandingIcon,
  PanelsTopLeft,
  Sparkles,
  GroupIcon,
  LucidePanelTopClose,
  Users
} from "lucide-react";
import axios from "axios";
import { addToCart } from "../utils/cartUtils";

const Home = () => {
  const scrollRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [categoryCounts, setCategoryCounts] = useState({});


  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_BASEURL;
        const res = await axios.get(`${baseUrl}/api/products`);
        if (res.status !== 200) throw new Error("Failed to fetch products");
        const fetchedProducts = res.data?.data || [];
        setProducts(fetchedProducts);
        
        // Calculate category counts
        const counts = {};
        fetchedProducts.forEach(product => {
          const category = product.category;
          counts[category] = (counts[category] || 0) + 1;
        });
        setCategoryCounts(counts);
        
        console.log(res.data)
      } catch (err) {
        setError(err.message);
      } finally {
      }
    };

    fetchProducts();
  }, []);

  const categories = [
  {
    name: "Cleaning Consumables",
    slug: "cleaning-consumables",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Paper & Restroom Supplies",
    slug: "paper-restroom-supplies",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Dispensing & Containers",
    slug: "dispensing-containers",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Broom & Brushes",
    slug: "broom-brushes",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Personal Protective Equipment",
    slug: "ppe",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Carts & Material Handling",
    slug: "carts-material-handling",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Waste Management",
    slug: "waste-management",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Window & High-Reach Cleaning",
    slug: "window-high-reach",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Safety, Signage & Accessories",
    slug: "safety-signage",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Mopping Systems",
    slug: "mopping-systems",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
  {
    name: "Floor Care & Maintenance",
    slug: "floor-care",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  },
];


  // Handle Navbar Background on Scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scroll = (direction) => {
  if (!scrollRef.current) return;

  const el = scrollRef.current;
  const scrollAmount = el.clientWidth * 0.9;

  el.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  });
};


  useEffect(() => {
  const el = scrollRef.current;
  if (!el) return;

  const updateScrollButtons = () => {
    const { scrollLeft, scrollWidth, clientWidth } = el;

    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  updateScrollButtons(); // initial check
  el.addEventListener("scroll", updateScrollButtons);

  return () => el.removeEventListener("scroll", updateScrollButtons);
}, [categories]);


  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased ">
      {/*HERO SECTION*/}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/55 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* CONTENT */}
        <div className="relative z-20 text-center px-6 max-w-4xl">

          {/* Accent */}
          <span className="inline-block mb-4 text-[10px] tracking-[0.35em] uppercase text-[#C5A059]">
            Professional Cleaning & Utility Products
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight mb-6">
            Built for <span className="gold-gradient-text italic font-light">
              Professional Excellence
            </span>
          </h1>

          {/* Copy */}
          <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Wooden Jug manufactures high-quality cleaning and utility solutions designed
            for healthcare, hospitality, and professional environments where reliability
            and performance matter.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-[#C5A059] text-black font-semibold tracking-widest hover:bg-white transition-all duration-300" onClick={() => navigate('/products')}>
              VIEW PRODUCTS
            </button>
            <button className="px-8 py-4 border border-white/30 text-white font-semibold tracking-widest hover:bg-white hover:text-black transition-all duration-300" onClick={() => navigate("/about")}>
              OUR MISSION
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400">
            Scroll
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#C5A059] to-transparent" />
        </div>
      </section>



      {/* VALUE PILLARS */}
      <section className="py-12 bg-zinc-950 border-y border-zinc-800">
        <div className="w-full px-6 lg:px-12 xl:px-16 2xl:px-24 grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: ShieldCheckIcon,
              label: "QUALITY ASSURED",
              val: "All products meet ISO environmental and safety standards",
            },
            {
              icon: Clock10Icon,
              label: "FAST DEPLOYMENT",
              val: "Bulk inventory readiness fro large-scale facility requirements",
            },
            {
              icon: Users,
              label: "B2B EXPERTS",
              val: "Dedicated support teams for complex producrement processes",
            },

          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <item.icon className="w-6 h-6" style={{ color: "#C5A059" }} />

              <div className="text-sm md:text-base font-semibold tracking-wide" style={{ color: "#C5A059" }}>
                {item.label}
              </div>

              <div className="text-[10px] tracking-widest uppercase">
                {item.val}
              </div>
            </div>
          ))}
        </div>
      </section>



      <section className="py-24 md:py-32 bg-black relative overflow-hidden">
        {/* Ambient background effects */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="w-full px-6 lg:px-12 xl:px-16 2xl:px-24 relative z-10">
          {/* Header Section */}
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#C5A059]/30 rounded-full mb-6 backdrop-blur-sm bg-[#C5A059]/5">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-medium text-[#C5A059] tracking-widest">HANDCRAFTED EXCELLENCE</span>
              </div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight">
                Shop By Category
              </h2>
              <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                Each piece is precision-machined and hand-finished in our California studio,
                blending timeless design with modern craftsmanship.
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className={`group p-4 border rounded-full transition-all duration-300 ${canScrollLeft
                  ? 'border-zinc-700 hover:border-[#C5A059] hover:bg-[#C5A059]/10 hover:scale-110'
                  : 'border-zinc-900 opacity-30 cursor-not-allowed'
                  }`}
                aria-label="Scroll left"
              >
                <ChevronLeft className={`w-6 h-6 transition-colors ${canScrollLeft ? 'text-gray-400 group-hover:text-[#C5A059]' : 'text-gray-700'
                  }`} />
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className={`group p-4 border rounded-full transition-all duration-300 ${canScrollRight
                  ? 'border-zinc-700 hover:border-[#C5A059] hover:bg-[#C5A059]/10 hover:scale-110'
                  : 'border-zinc-900 opacity-30 cursor-not-allowed'
                  }`}
                aria-label="Scroll right"
              >
                <ChevronRight className={`w-6 h-6 transition-colors ${canScrollRight ? 'text-gray-400 group-hover:text-[#C5A059]' : 'text-gray-700'
                  }`} />
              </button>
            </div>
          </div>

          {/* Product Categories */}
          {categories.length > 0 && (
            <div
              ref={scrollRef}
              className="flex gap-6 md:gap-8 overflow-x-auto hide-scrollbar pb-12 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((category, index) => (
                <div
                  key={category.name}
                  className="min-w-[300px] md:min-w-[420px] group snap-center cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() =>
                    navigate(`/products?category=${encodeURIComponent(category.name)}`)
                  }
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 mb-6 border border-zinc-800 group-hover:border-[#C5A059]/50 transition-all duration-500">
                    {/* Image */}
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between p-8">
                      {/* Top Badge */}
                      <div className="flex justify-end">
                        <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                          <span className="text-xs text-[#C5A059] font-medium tracking-wider">VIEW COLLECTION</span>
                        </div>
                      </div>

                      {/* Bottom Content */}
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-3xl md:text-4xl font-bold tracking-widest text-white mb-3 drop-shadow-2xl">
                          {category.name}
                        </h3>
                        <div className="flex items-center gap-3">
                          <div className="h-px flex-1 bg-gradient-to-r from-[#C5A059] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          <span className="text-gray-300 text-sm tracking-widest font-medium">
                            {categoryCounts[category.name] || 0} PRODUCTS
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </div>
                  </div>

                  {/* Bottom Label with Hover Effect */}
                  <div className="flex items-center justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="h-px w-8 bg-[#C5A059] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    <span className="text-xs text-gray-500 tracking-widest font-medium group-hover:text-[#C5A059] transition-colors duration-300">
                      EXPLORE COLLECTION
                    </span>
                    <div className="h-px w-8 bg-[#C5A059] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Scroll Indicator */}
          {categories.length > 0 && canScrollRight && (
            <div className="flex justify-center mt-8 opacity-60 animate-pulse">
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs text-gray-500 tracking-widest">SCROLL FOR MORE</span>
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 rounded-full bg-[#C5A059]"
                      style={{ animationDelay: `${i * 150}ms` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      </section>

      {/* ABOUT US */}
      <section className="py-32 bg-[#0a0a0a] border-t border-zinc-800">
        <div className="w-full px-6 lg:px-12 xl:px-16 2xl:px-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}
          <div className="relative h-[600px] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#C5A059]/10 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
              alt="Professional cleaning facility"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block mb-4 text-[20px] tracking-[0.35em] uppercase " style={{ color: "#C5A059" }}>
              About Wooden Jug
            </span>

            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              Wooden Jug is a B2B-focused supplier of janitorial and facility maintenance products, serving commercial, institutional, and industrial environments through a structured and reliable product catalog.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              We provide a comprehensive range of commercial-grade cleaning, hygiene, and facility supplies designed to support efficient operations across offices, hospitals, hotels, educational institutions, and industrial facilities.
            </p>

            <div className="space-y-4 mb-10 border-l-2 border-[#C5A059]/30 pl-6">
              <div>
                <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                  Professional-Grade Durability
                </h4>
                <p className="text-gray-400 text-sm">
                  Engineered to withstand intensive daily use in demanding commercial settings
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                  Sustainable Manufacturing
                </h4>
                <p className="text-gray-400 text-sm">
                  Eco-conscious production processes with minimal environmental impact
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C5A059] rounded-full"></span>
                  Dedicated B2B Support
                </h4>
                <p className="text-gray-400 text-sm">
                  Expert consultation and customized solutions for large-scale procurement
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/about")}
              className="px-8 py-4 border border-[#C5A059] text-[#C5A059] font-semibold tracking-widest hover:bg-[#C5A059] hover:text-black transition-all duration-300 inline-flex items-center gap-3 group"
            >
              DISCOVER OUR STORY
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;