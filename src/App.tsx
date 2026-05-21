import React, { useState } from 'react';
import { Star, Mail, Phone, Instagram, Facebook, Twitter, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import BenefitsSection from './components/BenefitsSection';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import ShareExperienceForm from './components/ShareExperienceForm';
import ContactSection from './components/ContactSection';
import { Product, Testimonial } from './types';
import {
  HERO_BACKGROUND,
  ABOUT_COCONUT_IMAGE,
  BENEFITS,
  INITIAL_PRODUCTS,
  INITIAL_TESTIMONIALS
} from './data';

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  // Cart & UI States
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Custom Dynamic Reviews List
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);

  // Newsletter subscription
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Toast State for quick adding to cart
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { product, quantity: 1 }];
    });

    // Fire tiny confirmation toast
    setToastMessage(`Added ${product.name} to your cart!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.product.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Add testimonial to feed
  const handleAddTestimonial = (newTestimonial: Testimonial) => {
    setTestimonials((prev) => [newTestimonial, ...prev]);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4000);
  };

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-800 selection:bg-emerald-800/10 selection:text-emerald-900 scroll-smooth flex flex-col justify-between">
      
      {/* Stick Header Action bar & Nav bar */}
      <Navbar 
        cartCount={totalCartCount} 
        onOpenCart={() => setCartOpen(true)} 
      />

      {/* Main Container */}
      <main className="flex-1">

        {/* 1. HERO SECTION */}
        <section 
          id="home"
          className="relative min-h-[580px] sm:min-h-[640px] flex items-center bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
        >
          {/* Deep professional bluish-teal tint-overlay */}
          <div className="absolute inset-0 bg-neutral-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/45 via-sky-950/40 to-neutral-900/70" />

          {/* Interactive floating elements details */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-white font-sans z-10">
            <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.1] text-white">
                Pure Nature, <br />
                <span className="text-emerald-300">Pure Wellness</span>
              </h1>
              {/* Minimal Description */}
              <p className="text-neutral-200 text-base sm:text-lg max-w-lg leading-relaxed font-light">
                Experience the Harold Hemmings Difference. Hand-harvested, raw, and organic cold-pressed coconut oil for absolute purity.
              </p>
              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => handleScrollTo('#products')}
                  className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md hover:shadow-emerald-900/20 cursor-pointer"
                >
                  Shop Now
                </button>
                <button
                  onClick={() => handleScrollTo('#benefits')}
                  className="border border-white/60 hover:border-white bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-300 backdrop-blur-xs cursor-pointer"
                >
                  Explore Benefits
                </button>
              </div>
            </div>
          </div>
        </section>


        {/* 2. ABOUT HAROLD HEMMINGS */}
        <section id="about" className="py-20 sm:py-24 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
              
              {/* LHS Content Description */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-semibold text-emerald-800 uppercase tracking-widest block mb-2 font-sans">
                    Our Legacy
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight leading-snug">
                    About Harold Hemmings
                  </h2>
                </div>

                <div className="space-y-4 text-base text-neutral-600 leading-relaxed font-sans font-light">
                  <p>
                    Harold Hemmings Coconut Oil is a trusted name with a legacy of delivering authentic, organic, and cold-pressed coconut oil. Our natural extraction process preserves nutrients without heat or chemicals, ensuring unmatched purity and taste.
                  </p>
                  <p>
                    We believe in transparency and authenticity—nothing artificial, just nature's best in every jar. Perfect for skin, hair, cooking, and holistic wellness.
                  </p>
                </div>

                {/* Sub-pills (Without the removed address pill!) */}
                <div className="flex flex-wrap gap-3 pt-3">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-50 border border-neutral-100 text-xs font-semibold text-neutral-600 shadow-3xs">
                    <Mail className="w-3.5 h-3.5 text-emerald-700" />
                    techguy524@gmail.com
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-50 border border-neutral-100 text-xs font-semibold text-neutral-600 shadow-3xs">
                    <Phone className="w-3.5 h-3.5 text-emerald-700" />
                    1-856-308-4389
                  </div>
                </div>
              </div>

              {/* RHS Image Illustration (Beautifully rounded & presented) */}
              <div className="lg:col-span-5 relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-100 to-sky-100 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500" />
                <div className="relative rounded-3xl overflow-hidden border border-neutral-100 bg-neutral-50 shadow-sm aspect-square max-w-sm sm:max-w-md mx-auto">
                  <img
                    src={ABOUT_COCONUT_IMAGE}
                    alt="Organic Raw Coconuts"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Glass Card Overlay accent */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md rounded-2xl p-4 border border-white/40 shadow-xs flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-neutral-800 font-sans tracking-wide">100% Extract</p>
                      <p className="text-[10px] text-neutral-500 font-sans">Zero Preservatives Added</p>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* 3. BENEFITS OF COCONUT OIL SECTION */}
        <BenefitsSection benefits={BENEFITS} />


        {/* 4. OUR PRODUCTS */}
        <section id="products" className="py-20 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-widest block mb-1">
                Pure Wellness Line
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
                Our Products
              </h2>
            </div>

            {/* Products cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {INITIAL_PRODUCTS.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onAddToCart={handleAddToCart}
                  onQuickView={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          </div>
        </section>


        {/* 5. TESTIMONIALS: WHAT CUSTOMERS SAY */}
        <section className="py-20 bg-neutral-50/50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-widest block mb-1">
                Customer Stories
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight">
                What Customers Say
              </h2>
            </div>

            {/* Testimonials cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {testimonials.map((test) => (
                <div
                  key={test.id}
                  className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-xs flex flex-col justify-between transition-all duration-300 hover:shadow-md animate-in fade-in slide-in-from-bottom-2 space-y-5"
                >
                  <div className="flex flex-col space-y-4">
                    {/* Customer Avatar photo at top */}
                    <div>
                      <img
                        src={test.avatar}
                        alt={test.author}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-neutral-100 bg-neutral-50"
                      />
                    </div>

                    {/* Review text without quotation marks */}
                    <p className="text-sm sm:text-base text-neutral-700 font-sans font-light leading-relaxed">
                      {test.content}
                    </p>
                  </div>

                  {/* Stars and name side-by-side at the bottom */}
                  <div className="flex items-center gap-3 pt-2">
                    {/* Stars bar */}
                    <div className="flex gap-0.5 text-amber-500">
                      {Array.from({ length: test.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    {/* Customer name */}
                    <span className="text-sm text-neutral-500 font-medium font-sans">
                      {test.author}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* 6. SHARE YOUR EXPERIENCE FORM */}
        <ShareExperienceForm onAddTestimonial={handleAddTestimonial} />


        {/* 7. CONTACT US */}
        <ContactSection />

      </main>

      {/* 8. HIGH CONTRAST DARK FOOTER */}
      <footer className="bg-neutral-950 text-white font-sans border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-neutral-900">
            
            {/* Column 1: Brand Info */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-black tracking-tight text-white uppercase">
                Harold Hemmings Coconut Oil
              </h3>
              <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
                Pure. Organic. Cold-Pressed. Delivering the natural legacy of authentic premium coconut oil straight to your home.
              </p>
              {/* Direct links */}
              <div className="space-y-1.5 pt-2 text-xs">
                <a 
                  href="mailto:techguy524@gmail.com" 
                  className="text-emerald-400 hover:text-emerald-300 block transition-colors"
                >
                  techguy524@gmail.com
                </a>
                <a 
                  href="tel:1-856-308-4389" 
                  className="text-emerald-400 hover:text-emerald-300 block transition-colors"
                >
                  1-856-308-4389
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-bold tracking-wider uppercase text-neutral-400">
                Quick Links
              </h4>
              <nav className="flex flex-col space-y-2 text-xs font-medium text-neutral-300">
                <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo('#home'); }} className="hover:text-emerald-400 transition-colors">Home</a>
                <a href="#products" onClick={(e) => { e.preventDefault(); handleScrollTo('#products'); }} className="hover:text-emerald-400 transition-colors">Products</a>
                <a href="#benefits" onClick={(e) => { e.preventDefault(); handleScrollTo('#benefits'); }} className="hover:text-emerald-400 transition-colors">Benefits</a>
                <a href="#about" onClick={(e) => { e.preventDefault(); handleScrollTo('#about'); }} className="hover:text-emerald-400 transition-colors">About</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollTo('#contact'); }} className="hover:text-emerald-400 transition-colors">Contact</a>
              </nav>
            </div>

            {/* Column 3: Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-bold tracking-wider uppercase text-neutral-400">
                Newsletter
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Subscribe to receive special wellness recipes, offers, and premium stock alerts.
              </p>

              {newsletterSubscribed ? (
                <div className="p-3 bg-emerald-950 border border-emerald-900 rounded-xl text-emerald-400 text-xs font-medium flex items-center gap-2 animate-in fade-in duration-300">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0" />
                  <span>Subscribed successfully! Thank you.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-neutral-900 border border-neutral-800 text-white rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              {/* Social text list from screenshot footer: instagram, Facebook, Twitter */}
              <div className="flex gap-4 pt-2 text-neutral-400 text-xs font-medium">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">instagram</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">Facebook</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors font-medium">Twitter</a>
              </div>
            </div>

          </div>

          {/* Copyright signature */}
          <div className="pt-8 text-center text-[11px] text-neutral-500 font-medium">
            © 2026 Harold Hemmings. All rights reserved.
          </div>
        </div>
      </footer>


      {/* 9. PORTAL MODALS: Quick View & Cart Drawer */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Success Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white rounded-2xl px-5 py-3.5 shadow-xl border border-neutral-800 flex items-center gap-3 text-xs font-medium animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
