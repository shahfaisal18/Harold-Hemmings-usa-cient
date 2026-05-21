import React from 'react';
import { X, ShoppingBag, ShieldCheck, Leaf } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      {/* Overlay backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Content box */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Left Column */}
          <div className="aspect-[4/3] md:aspect-auto md:h-full min-h-[260px] bg-neutral-100 relative">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Organic Badge Overlay */}
            <div className="absolute top-4 left-4 bg-emerald-800/90 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
              <Leaf className="w-2.5 h-2.5" /> 100% Raw
            </div>
          </div>

          {/* Details Right Column */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-widest block mb-1">
                {product.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 tracking-tight leading-snug mb-2">
                {product.name}
              </h2>
              
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-extrabold text-neutral-900">${product.price.toFixed(2)}</span>
                <span className="text-neutral-300">|</span>
                <span className="text-xs text-neutral-500 font-medium">Volume: {product.volume}</span>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-6">
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Guarantees */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>No added chemicals or synthetic preservatives</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Sustainably hand-harvested coconuts</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 bg-emerald-800 text-white rounded-full py-2.5 px-4 font-semibold text-sm hover:bg-emerald-900 transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
              <button
                onClick={onClose}
                className="border border-neutral-200 text-neutral-700 hover:bg-neutral-50 rounded-full py-2.5 px-5 font-semibold text-sm transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
