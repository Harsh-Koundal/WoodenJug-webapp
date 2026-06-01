import React from "react";
import { useParams } from "react-router-dom";
import { PRODUCTS } from "../../constants";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
  const { category, subCategory } = useParams();

  const filteredProducts = PRODUCTS.filter(
    (p) => p.category === category && p.subCategory === subCategory
  );

  return (
    <div className="container mx-auto px-6 py-12 md:py-20">
      {/* Header */}
      <div className="mb-16 border-b border-wjgold/10 pb-12">
        <h4 className="text-wjgold text-xs font-bold tracking-[0.3em] uppercase mb-4">
          {category}
        </h4>

        <h1 className="font-headline text-4xl md:text-6xl text-textlight tracking-widest uppercase leading-tight">
          {subCategory}
        </h1>

        <p className="text-textlight/40 mt-4 text-sm uppercase tracking-widest">
          Showing {filteredProducts.length} Results
        </p>
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-textlight/30 uppercase tracking-[0.2em]">
            Inventory arriving soon for this area.
          </p>
        </div>
      )}

      {/* Cross-Sell / Trade Promo */}
      <div className="mt-32 bg-charcoal border border-wjgold/10 p-12 md:p-20 text-center">
        <h2 className="font-headline text-3xl gold-gradient-text tracking-widest mb-6 uppercase">
          Procurement Support
        </h2>

        <p className="text-textlight/60 max-w-2xl mx-auto mb-10 font-light">
          Managing a large property? Our concierge team can help you build a
          unified equipment list for every department.
        </p>

        <button className="bg-wjgold hover:bg-higold text-midnight px-12 py-4 font-bold tracking-[0.2em] transition-all transform hover:scale-105">
          REQUEST BULK QUOTE
        </button>
      </div>
    </div>
  );
};

export default CategoryPage;
