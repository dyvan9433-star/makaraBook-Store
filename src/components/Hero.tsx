/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Sparkles, BookOpen, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  cartCount: number;
  onCartOpen: () => void;
  favouriteCount: number;
  onWishlistOpen: () => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeGenre: string;
  onSelectGenre: (genre: string) => void;
  onShopNowClick: () => void;
}

export default function Hero({
  cartCount,
  onCartOpen,
  favouriteCount,
  onWishlistOpen,
  searchTerm,
  onSearchChange,
  activeGenre,
  onSelectGenre,
  onShopNowClick,
}: HeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const GENRES = [
    { key: 'all', label: 'All Catalog' },
    { key: 'mystery', label: 'Mystery & Thriller' },
    { key: 'science', label: 'Science & Tech' },
    { key: 'romance', label: 'Romance & Drama' },
    { key: 'literature', label: 'Literature & Poetry' },
  ];

  return (
    <header className="w-full flex flex-col bg-white">
      {/* Top Announcement Bar - Red as pictured */}
      <div className="w-full bg-[#ea3c24] text-white text-xs font-medium py-2.5 px-4 text-center tracking-wide flex items-center justify-center gap-1.5 shadow-sm">
        <span>Free express shipping with orders over £150.</span>
        <button 
          onClick={onShopNowClick} 
          className="underline font-bold hover:text-stone-100 transition-colors cursor-pointer"
        >
          Shop Now
        </button>
      </div>

      {/* Main Navigation Header */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between border-b border-stone-100 relative z-40">
        
        {/* Dunki Logo - Bold red serif */}
        <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => onSelectGenre('all')}>
          <div className="w-9 h-9 rounded bg-[#ea3c24] flex items-center justify-center text-white font-serif font-black text-xl shadow-md shadow-red-200">
            D
          </div>
          <span className="font-serif font-black text-2xl tracking-tight text-stone-900 flex items-center gap-1">
            Dunki<span className="text-[#ea3c24] font-sans font-bold text-xs bg-stone-100 px-1.5 py-0.5 rounded ml-1 tracking-wider uppercase">Books</span>
          </span>
        </div>

        {/* Desktop Custom Nav Links as pictured */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-600">
          <button 
            onClick={() => { onSelectGenre('all'); onShopNowClick(); }} 
            className="hover:text-[#ea3c24] transition-colors relative py-1"
          >
            Home
          </button>
          
          {/* Shop with active indicator if filtering */}
          <div className="relative group py-1">
            <button className="flex items-center gap-1 hover:text-[#ea3c24] transition-colors">
              Shop <span className="text-[9px] bg-[#ea3c24]/10 text-[#ea3c24] px-1 py-0.2 rounded font-mono">NEW</span>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white rounded-lg shadow-xl border border-stone-100 py-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50">
              {GENRES.map((g) => (
                <button
                  key={g.key}
                  onClick={() => onSelectGenre(g.key)}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-stone-50 transition-colors ${
                    activeGenre === g.key ? 'text-[#ea3c24] font-bold' : 'text-stone-700'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <a href="#journal" className="hover:text-[#ea3c24] transition-colors">Blog</a>
          <a href="#explore-lib" className="hover:text-[#ea3c24] transition-colors">Library</a>
          <a href="#about-info" className="hover:text-[#ea3c24] transition-colors">About Us</a>
          <a href="#about-info" className="hover:text-[#ea3c24] transition-colors">Contact Us</a>
        </nav>

        {/* Interactive Bar (Search, Wishlist, Cart, User) */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Search bar widget */}
          <div className="hidden sm:flex items-center relative w-48 lg:w-60">
            <input
              id="search-input"
              type="text"
              placeholder="Search by title, author..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#ea3c24] focus:ring-1 focus:ring-[#ea3c24] transition-all"
            />
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Search Icon triggers filter in mobile */}
          <button className="sm:hidden p-2 text-stone-600 hover:text-[#ea3c24]" title="Search">
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Icon with live notifications badge */}
          <button 
            id="wishlist-notification-btn"
            onClick={onWishlistOpen}
            className="p-2 rounded-full hover:bg-stone-100 text-stone-600 hover:text-[#ea3c24] relative transition-all"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {favouriteCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-stone-900 border border-white text-[9px] text-white font-bold rounded-full flex items-center justify-center animate-pulse">
                {favouriteCount}
              </span>
            )}
          </button>

          {/* Cart Icon with live checkout count */}
          <button 
            id="cart-notification-btn"
            onClick={onCartOpen}
            className="p-2 rounded-full hover:bg-stone-100 text-stone-600 hover:text-[#ea3c24] relative transition-all"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#ea3c24] border border-white text-[9px] text-white font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Profile simulation button */}
          <button 
            className="p-2 rounded-full hover:bg-stone-100 text-stone-600 hover:text-stone-900 transition-all"
            title="My Account"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Mobile menu burger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-stone-100 text-stone-600"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-stone-50 border-b border-stone-200 py-4 px-6 flex flex-col gap-4 animate-fade-in relative z-30">
          <div className="flex items-center relative w-full">
            <input
              id="mobile-search-input"
              type="text"
              placeholder="Search by title, author..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs rounded bg-white border border-stone-200 focus:outline-none"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>
          <div className="flex flex-col gap-3.5 text-sm font-semibold text-stone-700">
            <button 
              onClick={() => { setMobileMenuOpen(false); onSelectGenre('all'); onShopNowClick(); }}
              className="text-left py-1.5 border-b border-stone-100"
            >
              Home
            </button>
            <span className="text-xs text-stone-400 uppercase tracking-widest font-bold mt-2">Filter Store Genres:</span>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {GENRES.map((g) => (
                <button
                  key={g.key}
                  onClick={() => {
                    onSelectGenre(g.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 rounded text-xs text-center border transition-all ${
                    activeGenre === g.key 
                      ? 'bg-[#ea3c24] border-[#ea3c24] text-white font-bold' 
                      : 'bg-white border-stone-100 text-stone-600'
                  }`}
                >
                  {g.label.split(' ')[0]}
                </button>
              ))}
            </div>
            <a href="#journal" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-stone-100">Read Journal</a>
            <a href="#about-info" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-stone-100">About Us / Contact</a>
          </div>
        </div>
      )}

      {/* Big Editorial Hero Banner */}
      <section className="w-full bg-[#fcf9f5] py-14 lg:py-20 overflow-hidden relative border-b border-stone-100">
        {/* Ornamental soft circles for premium editorial layout */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="flex flex-col text-left max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ea3c24] font-mono bg-[#ea3c24]/5 px-2.5 py-1 rounded">
                Online book's store
              </span>
              <div className="flex items-center gap-1 text-[10px] text-stone-500 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Curated Editions</span>
              </div>
            </div>

            {/* Title: Playfair-like Serif typography */}
            <h1 className="font-serif font-black text-stone-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight mb-6">
              Top 20 Books <br />
              <span className="text-stone-900 font-normal">For Year</span>
            </h1>

            <p className="text-stone-600 text-[15px] sm:text-[16px] leading-relaxed mb-8 max-w-lg">
              Indulge in masterpieces curated specifically for literary lovers. From rare limited prints to world-class gripping mystery thrillers, Dunki stands as the ultimate sanctuary for your next quiet afternoon.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                id="hero-shop-now-btn"
                onClick={onShopNowClick}
                className="px-8 py-4 rounded bg-[#ea3c24] text-white font-bold text-sm hover:bg-[#d02c15] shadow-lg shadow-red-200 active:scale-95 transition-all duration-200"
              >
                Shop Now
              </button>
              <a
                href="#explore-lib"
                className="px-6 py-4 rounded border border-stone-200 text-stone-800 font-semibold text-sm bg-white/50 hover:bg-white active:scale-95 transition-all duration-200 flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-[#ea3c24]" />
                Explore Library
              </a>
            </div>
            
            {/* Real performance status line (Humility design constraint: literal and clean) */}
            <div className="mt-8 pt-6 border-t border-stone-200/60 flex items-center gap-6 text-xs text-stone-500 font-mono">
              <div>
                <span className="font-bold text-stone-900 text-base font-serif">14k+</span> Active Customers
              </div>
              <div className="w-[1.5px] h-6 bg-stone-200" />
              <div>
                <span className="font-bold text-stone-900 text-base font-serif">6M+</span> Available Catalog
              </div>
            </div>
          </div>

          {/* Hero Right Visual Stack (Tactile overlapping books) */}
          <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
            
            {/* Visual Book Stack matching picture */}
            <div className="relative w-full h-[360px] flex items-center justify-center scale-95 sm:scale-105">
              
              {/* Overlapping back book 1 - Brown-maroon book ("Love") */}
              <div 
                className="absolute shadow-2xl rounded-r-lg w-44 h-[270px] transform -rotate-12 translate-x-[-120px] translate-y-4 hover:-rotate-[13deg] hover:translate-y-2 transition-all duration-300 z-10"
                style={{ background: 'linear-gradient(135deg, #7c2d12 0%, #431407 100%)' }}
              >
                <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 to-transparent z-20" />
                <div className="absolute inset-x-0 bottom-8 text-center text-amber-500 font-serif tracking-widest text-lg opacity-85 uppercase select-none">
                  Love
                </div>
              </div>

              {/* Overlapping middle book 2 - Deep blue code-knowledge book ("Explore Your Knowledge") */}
              <div 
                className="absolute shadow-2xl rounded-r-lg w-48 h-[290px] transform rotate-6 translate-x-[90px] translate-y-[-20px] hover:rotate-[7deg] hover:translate-y-[-24px] transition-all duration-300 z-15"
                style={{ background: 'linear-gradient(135deg, #1b3a4b 0%, #0c1c24 100%)' }}
              >
                {/* Book Spines and Gold features */}
                <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 to-transparent z-20" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between text-[#e2e8f0]">
                  <div className="text-[10px] uppercase tracking-widest text-amber-500 font-mono">Adora-Mo</div>
                  <div className="flex flex-col items-center justify-center my-auto border-y border-white/10 py-4">
                    <p className="font-serif font-bold text-base text-center leading-tight">Explore Your</p>
                    <p className="font-serif font-bold text-base text-center text-amber-400">Knowledge</p>
                    <div className="w-2.5 h-2.5 rounded-full border border-amber-400 mt-2 flex items-center justify-center">
                      <span className="text-[6px] text-amber-400 font-bold">&#9670;</span>
                    </div>
                  </div>
                  <div className="text-[8px] font-mono opacity-50 text-center">DUNKI CLASSICS</div>
                </div>
              </div>

              {/* Overlapping primary cover book 3 - Teal-emerald aesthetic cover ("Odegree") */}
              <div 
                className="absolute shadow-2xl rounded-r-lg w-46 h-[280px] transform -rotate-3 translate-x-[-15px] translate-y-[-10px] hover:-rotate-1 hover:translate-y-[-15px] transition-all duration-300 z-20"
                style={{ background: 'linear-gradient(135deg, #0f766e 0%, #0d2c29 100%)' }}
              >
                <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 to-transparent z-25" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-center text-[9px] font-mono opacity-60">
                    <span>Odegree</span>
                    <span>Classics</span>
                  </div>
                  
                  {/* Embossed minimal custom graphic container */}
                  <div className="w-16 h-16 rounded-full border-2 border-white/10 mx-auto flex items-center justify-center my-auto relative">
                    <div className="w-10 h-10 rounded-full border-dashed border border-white/20 animate-spin-slow flex items-center justify-center">
                      <span className="text-amber-400 text-xs">&#10022;</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[8px] tracking-widest opacity-50">BY DUNKI STORE</span>
                  </div>
                </div>
              </div>

              {/* Stack effect details shadows below the books */}
              <div className="absolute bottom-1 w-72 h-4 bg-stone-900/10 blur-xl rounded-full translate-y-12" />
            </div>

          </div>

        </div>
      </section>
    </header>
  );
}
