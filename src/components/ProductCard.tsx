import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs flex flex-col overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Product Image */}
      <div className="relative group overflow-hidden aspect-[4/3] bg-neutral-100">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="mb-4">
          {/* Title */}
          <h3 className="text-xl font-serif font-bold text-neutral-900 tracking-tight leading-snug">
            {product.name}
          </h3>
          {/* Metadata */}
          <p className="text-sm text-neutral-500 font-sans mt-1">
            {product.category} • {product.volume}
          </p>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="flex items-center justify-between mt-auto mb-3">
          <span className="text-lg font-extrabold text-neutral-900 font-sans">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold px-4 py-2 rounded-full transition-colors font-sans cursor-pointer focus:ring-2 focus:ring-neutral-200"
          >
            Add to Cart
          </button>
        </div>

        {/* Quick View Link */}
        <div className="mt-1 border-t border-gray-50 pt-3">
          <button
            onClick={() => onQuickView(product)}
            className="text-xs text-neutral-400 hover:text-emerald-800 transition-colors underline underline-offset-4 font-sans cursor-pointer"
          >
            Quick View
          </button>
        </div>
      </div>
    </div>
  );
}
