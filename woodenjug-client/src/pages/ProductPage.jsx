import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { addToCart } from "../utils/cartUtils";
import { ArrowLeft, ShoppingCart, MessageSquare, Loader2, Check, AlertCircle } from "lucide-react";
import { toast } from "react-toastify";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartLoading, setCartLoading] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/api/products/${id}`
        );

        const p = res.data?.data;

        if (!p) {
          throw new Error("Product not found");
        }

        setProduct(p);
        setMainImage(p.gallery?.[0] || p.image || "");

        // Set default selections
        if (p.formats?.length) {
          setSelectedFormat(p.formats[0]);
        }

        if (p.quantities?.length) {
          const recommended = p.quantities.find(q => q.recommended);
          setSelectedQuantity(recommended ? recommended.amount : p.quantities[0].amount);
        }
      } catch (err) {
        setError(err.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      setCartLoading(true);
      
      const cartItem = {
        _id: product._id,
        name: product.name,
        price: product.price,
        image: mainImage,
        description: product.description,
        quantity: qty,
        option: selectedFormat || `${selectedQuantity}ct`,
      };

      await addToCart(cartItem);
      setAddedToCart(true);
      toast.success("✓ Added to cart");

      setTimeout(() => {
        setAddedToCart(false);
      }, 800);
    } catch (err) {
      toast.error("Failed to add to cart");
    } finally {
      setCartLoading(false);
    }
  };

  const handleSendQuery = () => {
    navigate("/product-enquiry", { state: { product } });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-zinc-900 border-t-[#C5A059] rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-gray-400 tracking-widest text-sm">LOADING PRODUCT</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-red-500/70" />
          </div>
          <p className="text-red-400 font-medium mb-4">{error || "Product not found"}</p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-2 bg-[#C5A059] text-black rounded-lg font-medium hover:bg-white transition-all"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] text-white font-sans antialiased min-h-screen flex flex-col">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header with Back Button */}
      <div className="border-b border-white/5 top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md">
        <div className="max-w-8xl mx-auto px-6 md:px-12 py-6 flex items-center gap-4">
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm tracking-widest">BACK TO PRODUCTS</span>
          </button>
          <div className="h-px flex-1 bg-gradient-to-r from-[#C5A059]/50 to-transparent"></div>
          <span className="text-xs text-[#C5A059] tracking-widest font-medium hidden sm:block">
            PRODUCT DETAILS
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
      <div className="relative max-w-8xl mx-auto px-6 md:px-12 py-12 3xl:py-24 2xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 2xl:gap-24 items-start">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative group overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-black aspect-square border border-zinc-800 w-full max-w-md mx-auto lg:max-w-md 3xl:max-w-2xl">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Product Tag */}
              {product.tag && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-[#C5A059] text-black text-xs font-bold px-3 py-1.5 rounded-full tracking-wider">
                    {product.tag}
                  </span>
                </div>
              )}

              {/* Image Loading Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Gallery Thumbnails */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3 max-w-md mx-auto lg:max-w-lg">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(img)}
                    className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                      mainImage === img
                        ? "border-[#C5A059] shadow-lg shadow-[#C5A059]/30"
                        : "border-zinc-700 hover:border-[#C5A059]/50"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col lg:pt-4">
            {/* Product Header */}
            <div className="mb-6 space-y-3">
              {product.category && (
                <div className="inline-block">
                  <span className="text-xs text-[#C5A059] font-bold tracking-widest uppercase border-b border-[#C5A059]/30 pb-1">
                    {product.category}
                  </span>
                </div>
              )}

              <div>
                <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">
                  {product.name}
                </h1>
              </div>

              {product.description && (
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            {/* Product Specifications */}
            <div className="space-y-4 py-6 border-t border-b border-zinc-800">
              {/* Material */}
              {product.material && (
                <div>
                  <p className="text-xs text-gray-500 tracking-widest font-semibold mb-1">MATERIAL</p>
                  <p className="text-sm text-gray-300">{product.material}</p>
                </div>
              )}

              {/* SKU */}
              {product.sku && (
                <div>
                  <p className="text-xs text-gray-500 tracking-widest font-semibold mb-1">SKU</p>
                  <p className="text-sm text-gray-300">{product.sku}</p>
                </div>
              )}

              {/* Stock Status */}
              {product.stock !== undefined && (
                <div>
                  <p className="text-xs text-gray-500 tracking-widest font-semibold mb-2">AVAILABILITY</p>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <p className="text-sm text-gray-300">
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity Selection */}
            {product.quantities && product.quantities.length > 0 && (
              <div className="space-y-3 py-6 border-b border-zinc-800">
                <label className="text-xs text-gray-400 font-semibold tracking-widest uppercase block">
                  Select Quantity
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {product.quantities.map((q) => (
                    <button
                      key={q.amount}
                      onClick={() => setSelectedQuantity(q.amount)}
                      className={`relative p-3 border-2 rounded-lg transition-all duration-300 text-left text-sm ${
                        selectedQuantity === q.amount
                          ? "border-[#C5A059] bg-[#C5A059]/10"
                          : "border-zinc-700 hover:border-[#C5A059]/50"
                      }`}
                    >
                      <div className="font-semibold text-sm">{q.amount}ct</div>
                      <div className="text-xs text-gray-400 mt-1">${q.price?.toFixed(2) || 'N/A'}</div>
                      {q.recommended && (
                        <span className="absolute top-1 right-1 text-[9px] px-1.5 py-0.5 bg-[#C5A059]/20 text-[#C5A059] rounded font-bold border border-[#C5A059]/40">
                          BEST
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Format Selection */}
            {product.formats && product.formats.length > 0 && (
              <div className="space-y-3 py-6 border-b border-zinc-800">
                <label className="text-xs text-gray-400 font-semibold tracking-widest uppercase block">
                  Select Format
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.formats.map((format) => (
                    <button
                      key={format}
                      onClick={() => setSelectedFormat(format)}
                      className={`p-3 border-2 rounded-lg transition-all duration-300 text-xs font-medium ${
                        selectedFormat === format
                          ? "border-[#C5A059] bg-[#C5A059]/10 text-white"
                          : "border-zinc-700 text-gray-400 hover:border-[#C5A059]/50 hover:text-white"
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="space-y-3 py-6 border-b border-zinc-800">
                <label className="text-xs text-gray-400 font-semibold tracking-widest uppercase block">
                  Key Features
                </label>
                <ul className="space-y-2">
                  {product.features.slice(0, 4).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C5A059] font-bold text-sm leading-none mt-0.5">✓</span>
                      <span className="text-xs text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Section */}
            <div className="mt-auto pt-6 space-y-4">

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  disabled={cartLoading || addedToCart}
                  className={`py-3 px-4 rounded-lg font-bold tracking-widest text-xs transition-all duration-300 flex items-center justify-center gap-2 border-2 ${
                    addedToCart
                      ? "bg-green-500/10 border-green-500 text-green-400"
                      : "bg-transparent border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059]/10"
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4" />
                      ADDED
                    </>
                  ) : cartLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      ADDING...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      ADD TO CART
                    </>
                  )}
                </button>

                <button
                  onClick={handleSendQuery}
                  className="py-3 px-4 bg-[#C5A059] text-black rounded-lg font-bold tracking-widest text-xs hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/30"
                >
                  <MessageSquare className="w-4 h-4" />
                  SEND QUERY
                </button>
              </div>

              {/* Info Card */}
              <div className="p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg">
                <p className="text-xs font-semibold text-[#C5A059] tracking-widest uppercase mb-1">Need Help?</p>
                <p className="text-xs text-gray-400">
                  Send a query for bulk pricing, custom specs, or support.
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;