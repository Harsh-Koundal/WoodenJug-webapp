import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex-shrink-0 w-80 bg-charcoal border border-wjgold/5 p-6 transition-all duration-500 hover:border-wjgold/30 hover:shadow-2xl hover:-translate-y-1"
    >
      <div className="relative aspect-square mb-6 overflow-hidden bg-midnight">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
      </div>

      <h4 className="font-headline text-wjgold text-xs tracking-widest mb-1 group-hover:text-higold transition-colors">
        {product.name}
      </h4>

      <p className="text-textlight/50 text-[10px] uppercase tracking-wider mb-4">
        {product.subCategory}
      </p>

      <div className="flex items-center justify-between border-t border-wjgold/10 pt-4">
        <span className="font-bold text-textlight tracking-wider">
          ${product.price.toFixed(2)}
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
