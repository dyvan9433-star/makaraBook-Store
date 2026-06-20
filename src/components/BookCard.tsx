/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { Book } from '../types';
import { motion } from 'motion/react';

interface BookCardProps {
  book: Book;
  onQuickView: (book: Book) => void;
  onAddToCart: (book: Book) => void;
  onToggleFavourite: (id: string) => void;
  isWishlisted: boolean;
}

export default function BookCard({
  book,
  onQuickView,
  onAddToCart,
  onToggleFavourite,
  isWishlisted,
}: BookCardProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 527,
    hours: 7,
    minutes: 5,
    seconds: 7,
  });

  useEffect(() => {
    if (!book.isSale || !book.saleEndTime) return;

    const end = new Date(book.saleEndTime).getTime();
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = end - now;
      
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [book.isSale, book.saleEndTime]);

  // Formatted price representation UK currency as shown in image e.g. £59.00
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
    }).format(value);
  };

  return (
    <div id={`book-card-${book.id}`} className="group flex flex-col items-center text-center w-full max-w-[270px] bg-white p-4 rounded-xl border border-stone-100 hover:shadow-xl hover:border-stone-200/80 transition-all duration-300">
      
      {/* Interactive 3D Book Container */}
      <div className="relative w-44 h-64 mb-5 flex items-center justify-center perspective-1000">
        
        {/* Wishlist button */}
        <button
          id={`wishlist-btn-${book.id}`}
          onClick={() => onToggleFavourite(book.id)}
          className="absolute top-2 right-2 z-30 p-2 rounded-full bg-white/90 text-stone-600 hover:text-rose-600 hover:scale-110 shadow-md hover:shadow-lg transition-all duration-200"
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Sale badge */}
        {book.badge && (
          <span className={`absolute top-2 left-2 z-30 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded shadow ${
            book.badge === 'SALE' ? 'bg-[#ea3c24] text-white' : 'bg-stone-900 text-white'
          }`}>
            {book.badge}
          </span>
        )}

        {/* Tactile Book Body */}
        <div 
          className="relative w-40 h-60 rounded-r shadow-2xl transition-transform duration-500 group-hover:rotate-y-12 transform-style-3d group-hover:scale-105 cursor-pointer"
          style={{ background: book.coverBg }}
          onClick={() => onQuickView(book)}
        >
          {/* Subtle pages shadow binding on left spine */}
          <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 via-black/10 to-transparent z-20 rounded-l-xs" />
          <div className="absolute top-0 left-0.5 w-[1px] h-full bg-white/20 z-20" />
          
          {/* Cover Art elements */}
          <div className="absolute inset-0 p-3 flex flex-col justify-between text-white z-10">
            {/* Top Header details */}
            <div className="flex justify-between items-start">
              <span className="text-[9px] uppercase tracking-widest font-semibold opacity-80 font-mono">
                {book.category}
              </span>
              <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center opacity-60">
                <span className="text-[7px]">D</span>
              </div>
            </div>

            {/* Inner frame ornament decoration */}
            <div className="my-auto py-2 border-y border-white/10 flex flex-col items-center">
              <p className="font-serif text-sm font-medium tracking-tight text-center line-clamp-3 px-1">
                {book.title}
              </p>
              <div className="w-6 h-[1.5px] bg-[#ea3c24] my-2" />
              <p className="text-[10px] opacity-75 font-mono italic text-center">
                {book.author}
              </p>
            </div>

            {/* Bottom Spine/ISBN details decoration */}
            <div className="flex justify-between items-center text-[7px] font-mono opacity-60">
              <span>EDITION I</span>
              <span>D-STORES</span>
            </div>
          </div>

          {/* Quick-buy Hover Ribbon overlay */}
          <div className="absolute inset-x-0 bottom-0 top-0 bg-stone-950/80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-25 flex flex-col items-center justify-center gap-3 p-4 rounded-r-xs">
            <button
              id={`quick-add-${book.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(book);
              }}
              className="w-full py-2.5 px-3 rounded bg-[#ea3c24] text-white font-semibold text-xs hover:bg-[#d02c15] active:scale-95 transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add to Cart
            </button>
            <button
              id={`quick-view-${book.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(book);
              }}
              className="w-full py-2 px-3 rounded bg-white text-stone-900 font-semibold text-xs hover:bg-stone-100 active:scale-95 transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
          </div>
        </div>
      </div>

      {/* Sale Timer Indicator as pictured in Dunki website mockup */}
      {book.isSale && (
        <div className="w-full bg-[#111111] text-white py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 mb-3.5 font-mono text-[10.5px]">
          <div className="flex flex-col items-center">
            <span className="font-bold tracking-tight text-white">{timeLeft.days.toString().padStart(3, '0')}</span>
            <span className="text-[7px] text-stone-400 uppercase">Days</span>
          </div>
          <span className="text-stone-500">:</span>
          <div className="flex flex-col items-center">
            <span className="font-bold tracking-tight text-white">{timeLeft.hours.toString().padStart(2, '0')}</span>
            <span className="text-[7px] text-stone-400 uppercase">Hrs</span>
          </div>
          <span className="text-stone-500">:</span>
          <div className="flex flex-col items-center">
            <span className="font-bold tracking-tight text-white">{timeLeft.minutes.toString().padStart(2, '0')}</span>
            <span className="text-[7px] text-stone-400 uppercase">Min</span>
          </div>
          <span className="text-stone-500">:</span>
          <div className="flex flex-col items-center">
            <span className="font-bold tracking-tight text-white">{timeLeft.seconds.toString().padStart(2, '0')}</span>
            <span className="text-[7px] text-stone-400 uppercase">Sec</span>
          </div>
        </div>
      )}

      {/* Textual Details */}
      <div className="flex flex-col items-center flex-1 w-full mt-1">
        <span className="text-[11px] uppercase tracking-widest text-[#ea3c24] font-semibold font-mono mb-1">
          {book.author}
        </span>
        <h3 
          className="font-serif font-medium text-stone-900 text-sm line-clamp-2 min-h-[40px] px-2 hover:text-[#ea3c24] cursor-pointer transition-colors"
          onClick={() => onQuickView(book)}
        >
          {book.title}
        </h3>

        {/* Pricing structure as shown in mockup */}
        <div className="flex items-center gap-2 mt-2">
          {book.originalPrice && (
            <span className="text-xs text-stone-400 line-through">
              {formatPrice(book.originalPrice)}
            </span>
          )}
          <span className="font-bold text-stone-900 text-sm">
            {formatPrice(book.price)}
          </span>
        </div>

        {/* Rating Stars as shown in mockup */}
        <div className="flex items-center gap-0.5 mt-2.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < Math.floor(book.rating)
                  ? 'text-amber-500 fill-amber-500'
                  : 'text-stone-200'
              }`}
            />
          ))}
          <span className="text-[10px] text-stone-400 ml-1">({book.reviewsCount})</span>
        </div>
      </div>

    </div>
  );
}
