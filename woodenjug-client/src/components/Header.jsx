import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, Menu, X, ChevronRight, UserPlus, Building } from "lucide-react";

// Import SVG files as URLs
import corporateIcon from "../assets/icons/corporate-building-office.svg";
import educationIcon from "../assets/icons/Education-School.svg";
import healthIcon from "../assets/icons/Healthcare-Hospital.svg";
import hospitalityIcon from "../assets/icons/Hospitality-Hotels.svg";
import industrialIcon from "../assets/icons/Industrial-warehousing.svg";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const categories = [
    "Cleaning Consumables",
    "Personal Protective Equipment",
    "Safety, Signage & Accessories",
    "Paper & Restroom Supplies",
    "Carts & Material Handling",
    "Mopping Systems",
    "Dispensing & Containers",
    "Waste Management",
    "Floor Care & Maintenance",
    "Broom & Brushes",
    "Window & High-Reach Cleaning",
    "All Products"
  ];



  // Load cart from localStorage
  useEffect(() => {
    const loadCart = () => {
      try {
        const storedCart = JSON.parse(localStorage.getItem("woodenjug_cart")) || [];
        setCartCount(storedCart.reduce((sum, item) => sum + item.quantity, 0));
      } catch (error) {
        console.error("Failed to load cart", error);
        setCartCount(0);
      }
    };

    loadCart();
    window.addEventListener("woodenjug_cart_updated", loadCart);

    return () => {
      window.removeEventListener("woodenjug_cart_updated", loadCart);
    };
  }, []);


  const handleSearch = () => {
    if (!query.trim()) return;
    setSearchOpen(false);
    // Use window.location for navigation in this demo
    window.location.href = `/products?search=${encodeURIComponent(query)}`;
    setQuery("");
  };

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const menus = [
    {
      title: "Products",
      links: [
        {
          label: "Categories",
          items: categories
        },
      ],
    },
    {
      title: "Facility",
      links: [
        {
          label: "Facility Types",
          items: [
            { label: "Corporate building & office", icon: corporateIcon },
            { label: "Education & school", icon: educationIcon },
            { label: "Healthcare & Hospital", icon: healthIcon },
            { label: "Hospitality & Hotels", icon: hospitalityIcon },
            { label: "Industrial & warehousing", icon: industrialIcon },
          ]
        },
      ],
    },
    {
      title: "Case Studies",
      path: "/case-studies",
    },
    {
      title: "About Us",
      path: "/about",
    },
    {
      title: "Contact Us",
      path: "/contact-us",
    },
  ];


  return (
    <>
      <style>{`
        .facility-icon {
          filter: brightness(0) saturate(100%) invert(100%) opacity(0.8);
        }
        .facility-menu-item:hover .facility-icon {
          filter: brightness(0) saturate(100%) invert(62%) sepia(84%) saturate(403%) hue-rotate(359deg) brightness(95%) contrast(87%);
        }
      `}</style>
      {/* HEADER */}
      <nav
        onMouseLeave={() => setActiveMenu(null)}
        className="sticky top-0 left-0 w-full z-50 bg-black pt-3 pb-5 lg:pt-4 lg:pb-1"
      >
        {/* Top Row */}
        <div className="flex items-center justify-between px-4 lg:px-8 xl:px-12 2xl:px-16 mb-5">
          {/* Left - Search */}
          <div className="flex items-center gap-3 w-[200px] lg:w-[260px]">
            {!searchOpen && (
              <Search
                className="w-7 h-7 lg:w-8 lg:h-8 cursor-pointer hover:opacity-80 transition"
                style={{ color: "#C5A059" }}
                onClick={() => setSearchOpen(true)}
              />
            )}

            {searchOpen && (
              <div className="hidden lg:flex items-center gap-2 bg-black border border-white/20 px-4 py-2 rounded-full">
                <Search size={20} style={{ color: "#C5A059" }} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search..."
                  className="bg-transparent outline-none text-sm text-white w-40 md:w-64"
                />
                <X
                  size={16}
                  className="cursor-pointer text-gray-400 hover:text-white"
                  onClick={() => { setSearchOpen(false); setQuery(""); }}
                />
              </div>
            )}
          </div>

          {/* Center - Logo */}
          <button onClick={() => handleNavigation("/")} className="text-center">
            <h1
              className="text-2xl font-black tracking-tight text-slate-300 lg:mb-1"
              style={{ fontFamily: 'Chamberi Headline', fontWeight: 'bold' }}
            >
              WOODEN<span style={{ color: "#C5A059", fontFamily: 'Chamberi Headline', fontWeight: 'bold' }}>JUG</span>
            </h1>
          </button>

          {/* Right - Cart & Menu */}
          <div className="flex items-center gap-6 w-[200px] lg:w-[260px] justify-end">
            <div className="relative cursor-pointer" onClick={() => handleNavigation("/my-cart")}>
              <ShoppingBag
                className="w-5 h-5 lg:w-7 lg:h-7 hover:opacity-80 transition"
                style={{ color: "#C5A059" }}
              />
              <span
                className="absolute -top-2 -right-2 text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                style={{ backgroundColor: "#C5A059" }}
              >
                {cartCount}
              </span>
            </div>
            <UserPlus
              className="w-6 h-6 lg:w-7 lg:h-7 cursor-pointer hover:opacity-80 transition hidden lg:block"
              style={{ color: "#C5A059" }}
            />
            <Menu
              className="w-6 h-6 lg:hidden cursor-pointer hover:opacity-80 transition"
              style={{ color: "#C5A059" }}
              onClick={() => setMobileOpen(true)}
            />
          </div>
        </div>

        {/* Mobile Search Overlay */}
        {searchOpen && (
          <>
            <div
              className="fixed inset-0 z-[98] lg:hidden"
              onClick={() => setSearchOpen(false)}
            />
            <div className="fixed top-24 left-4 right-4 z-[101] bg-black border border-white/20 rounded-xl px-4 py-3 lg:hidden">
              <div className="flex items-center gap-3">
                <Search size={18} style={{ color: "#C5A059" }} />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search..."
                  className="flex-1 bg-transparent outline-none text-white"
                />
                <X
                  size={18}
                  className="cursor-pointer text-gray-400 hover:text-white"
                  onClick={() => { setSearchOpen(false); setQuery(""); }}
                />
              </div>
            </div>
          </>
        )}

        {/* Desktop Navigation Bar */}
        <div
          className="hidden lg:flex gap-12 text-xs tracking-widest text-gray-400 justify-center w-full py-4 px-4 lg:px-8 xl:px-12 2xl:px-24"
          style={{ backgroundColor: "#080808" }}
        >
          {menus.map((menu) => (
            <div
              key={menu.title}
              onMouseEnter={() => setActiveMenu(menu.title)}
              className="relative"
            >
              <button
                onClick={() => menu.path && handleNavigation(menu.path)}
                className={`uppercase transition ${activeMenu === menu.title ? "text-amber-500" : "hover:text-amber-500"
                  }`}
                style={activeMenu === menu.title ? { color: "#C5A059" } : {}}
              >
                {menu.title}
              </button>
              <span
                className="absolute left-0 -bottom-1 rounded-full h-[2px] transition-all duration-300"
                style={{
                  backgroundColor: "#C5A059",
                  width: activeMenu === menu.title ? "100%" : "0"
                }}
              />
            </div>
          ))}
        </div>

        {/* MEGA MENU - Desktop */}
        {activeMenu && (
          <div
            className="absolute top-full left-0 w-full backdrop-blur-md border-t border-white/5 shadow-2xl"
            style={{ backgroundColor: "#080808" }}
          >
            {(() => {
              const activeMenuData = menus.find((menu) => menu.title === activeMenu);
              if (!activeMenuData?.links) return null;

              const isFacilityMenu = activeMenuData.title === "Facility";


              return (
                <div className="w-full px-8 lg:px-16 xl:px-24 2xl:px-32 py-8">
                  <div className="grid lg:grid-cols-[1fr_2fr] gap-20 max-w-[1600px] mx-auto">
                    {/* Left Section */}
                    <div className="flex flex-col justify-center space-y-6">
                      <h3
                        className="text-white text-4xl font-serif italic"
                        style={{ fontFamily: 'Chamberi Headline' }}
                      >
                        {activeMenuData.title}
                      </h3>
                      <div className="w-16 h-[2px]" style={{ backgroundColor: "#C5A059" }}></div>
                      <p className="text-white/50 text-base leading-relaxed max-w-md">
                        Explore our curated {activeMenuData.title.toLowerCase()} range
                        designed for premium commercial and hospitality spaces.
                      </p>
                    </div>

                    {/* Right Section */}
                    <div className="grid md:grid-cols-1 gap-12 lg:gap-20">
                      {activeMenuData.links.map((section) => (
                        <div key={section.label} className="space-y-6">
                          <h4
                            className="text-xs tracking-[0.2em] font-semibold uppercase border-b border-white/10 pb-3"
                            style={{ color: "#C5A059" }}
                          >
                            {section.label}
                          </h4>
                          <ul className="grid grid-cols-3 gap-x-6 gap-y-5">
                            {section.items.map((item) => {
                              const itemLabel = typeof item === "string" ? item : item.label;
                              const itemIcon = typeof item === "string" ? null : item.icon;

                              return (
                                <li key={itemLabel}>
                                  <button
                                    onClick={() => {
                                      if (itemIcon) {

                                        const facilitySlug = itemLabel
                                          .toLowerCase()
                                          .replace(/\s+&\s+/g, '-')
                                          .replace(/\s+/g, '-');
                                        handleNavigation(`/facility/${facilitySlug}`);
                                      } else {
                                        // It's a category
                                        handleNavigation(
                                          itemLabel.toLowerCase() === "all products"
                                            ? "/products"
                                            : `/products?category=${encodeURIComponent(itemLabel).toLowerCase()}`
                                        );
                                      }
                                    }}
                                    className="group flex items-center gap-2 text-white/60 hover:text-amber-200 transition-all duration-200 w-full text-left facility-menu-item"
                                  >
                                    {itemIcon && (
                                      <img
                                        src={itemIcon}
                                        alt={itemLabel}
                                        className="w-10 h-10 flex-shrink-0 transition-all duration-200 facility-icon"
                                      />
                                    )}
                                    <span
                                      className={`text-sm font-semibold leading-tight transition-all text-nowrap
    ${itemLabel.toLowerCase() === "all products"
                                          ? "text-[#C5A059] underline underline-offset-4 decoration-[#C5A059]"
                                          : "text-white/60 group-hover:text-[#C5A059]"
                                        }
  `}
                                    >
                                      {itemLabel}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/80 z-[90]"
            onClick={() => setMobileOpen(false)}
          />

          {/* Sidebar */}
          <aside className="fixed right-0 top-0 h-full w-[85%] max-w-sm bg-black z-[100] p-8 overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
              <span className="text-xs tracking-widest text-white/30">MENU</span>
              <X
                className="cursor-pointer"
                style={{ color: "#C5A059" }}
                onClick={() => setMobileOpen(false)}
              />
            </div>

            {/* Menu Items */}
            <div className="space-y-8">
              {menus.map((menu) => (
                <div key={menu.title} className="border-b border-white/10 pb-6">
                  {/* Menu Title */}
                  {menu.path ? (
                    <button
                      onClick={() => handleNavigation(menu.path)}
                      className="text-lg text-white italic font-serif mb-3 hover:opacity-80 transition"
                    >
                      {menu.title}
                    </button>
                  ) : (
                    <h3 className="text-lg text-white italic font-serif mb-3">
                      {menu.title}
                    </h3>
                  )}

                  {/* Submenu */}
                  {menu.links && (
                    <div className="space-y-2">
                      {menu.links.map((section) => (
                        <div key={section.label}>
                          <span
                            className="block text-xs tracking-widest uppercase mb-2"
                            style={{ color: "#C5A059" }}
                          >
                            {section.label}
                          </span>
                          <ul className="space-y-2 pl-4">
                            {section.items.map((item) => {
                              const itemLabel = typeof item === "string" ? item : item.label;
                              const itemIcon = typeof item === "string" ? null : item.icon;

                              return (
                                <li key={itemLabel}>
                                  <button
                                    onClick={() => {
                                      // Check if this is a facility item (has icon) or category item
                                      if (itemIcon) {
                                        // It's a facility - convert to slug format
                                        const facilitySlug = itemLabel
                                          .toLowerCase()
                                          .replace(/\s+&\s+/g, '-')
                                          .replace(/\s+/g, '-');
                                        handleNavigation(`/facility/${facilitySlug}`);
                                      } else {
                                        // It's a category
                                        handleNavigation(`/products?category=${encodeURIComponent(itemLabel).toLowerCase()}`);
                                      }
                                    }}
                                    className="flex items-center gap-2 text-white/60 hover:text-white transition text-sm"
                                  >
                                    {itemIcon && (
                                      <img
                                        src={itemIcon}
                                        alt={itemLabel}
                                        className="w-4 h-4"
                                        style={{ filter: 'brightness(0) saturate(100%) invert(100%)' }}
                                      />
                                    )}
                                    {itemLabel}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>
        </>
      )}
    </>
  );
};

export default Header;