import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-800">
              <ShoppingBag className="w-5 h-5" />
              <h2 className="text-lg font-bold">Shopping Cart</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-neutral-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-neutral-800 text-lg mb-1">Your cart is empty</h3>
                <p className="text-gray-500 text-sm max-w-[240px] mb-6">Add premium Harold Hemmings Coconut Oil products to start your wellness journey.</p>
                <button
                  onClick={onClose}
                  className="bg-emerald-800 text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-emerald-900 transition-colors shadow-sm"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-neutral-50 rounded-xl border border-neutral-100 transition-all hover:shadow-xs"
                  >
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 bg-gray-100 rounded-lg object-cover"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-neutral-800 text-sm">{item.product.name}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{item.product.category} • {item.product.volume}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-gray-200 bg-white rounded-full px-1 py-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1 text-gray-500 hover:text-emerald-800 rounded-full"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-semibold text-neutral-800">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1 text-gray-500 hover:text-emerald-800 rounded-full"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price & Delete */}
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-neutral-800 text-sm">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-gray-400 hover:text-rose-600 p-1 rounded-full transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={onClearCart}
                  className="text-xs text-neutral-500 hover:text-neutral-800 flex items-center gap-1.5 ml-auto pt-2"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear All Items
                </button>
              </div>
            )}
          </div>

          {/* Footer Checkout */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-100 p-6 bg-neutral-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-neutral-600">Subtotal</span>
                <span className="text-xl font-extrabold text-neutral-800">${total.toFixed(2)}</span>
              </div>
              <p className="text-neutral-500 text-[11px] mb-5">By completing checkout, you enjoy free ground shipping across the United States. No hidden fees.</p>
              <button
                onClick={() => {
                  alert(`Thank you for choosing Harold Hemmings!\nYour simulated order of $${total.toFixed(2)} has been placed successfully.`);
                  onClearCart();
                  onClose();
                }}
                className="w-full bg-emerald-800 text-white rounded-full py-3 font-semibold text-center hover:bg-emerald-900 transition-colors shadow-md block"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
