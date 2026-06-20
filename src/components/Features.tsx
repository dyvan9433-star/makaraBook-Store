/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CreditCard, Truck, BookOpen, Check } from 'lucide-react';
import { Book } from '../types';

interface FeaturesProps {
  onShopNowClick: () => void;
  onQuickView: (book: Book) => void;
  featuredBooks: Book[]; // Expects Reg Carr and Padley
}

export default function Features({
  onShopNowClick,
  onQuickView,
  featuredBooks,
}: FeaturesProps) {
  // Guard values for the diagoanal layout
  const bookDiana = featuredBooks.find(b => b.title.includes('Diana')) || featuredBooks[0];
  const bookPadley = featuredBooks.find(b => b.title.includes('PADLEY')) || featuredBooks[1];

  const valueProps = [
    {
      id: "vp-1",
      icon: <CreditCard className="w-8 h-8 text-[#ea3c24]" />,
      title: "Easy Payment",
      desc: "Have 100% Secure Payments",
    },
    {
      id: "vp-2",
      icon: <Truck className="w-8 h-8 text-[#ea3c24]" />,
      title: "Free Delivery",
      desc: "Order over £300 More",
    },
    {
      id: "vp-3",
      icon: <BookOpen className="w-8 h-8 text-[#ea3c24]" />,
      title: "Available",
      desc: "6 Million Books Available",
    },
  ];

  return (
    <section className="w-full flex flex-col bg-white">
      
      {/* 1. Value Proposition (USP) Grid */}
      <div id="usp-bar" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {valueProps.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-[#fdfaf6] p-6 rounded-xl border border-stone-100/60 hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-white rounded-lg shadow-sm">
                {item.icon}
              </div>
              <div className="text-left">
                <h4 className="font-serif font-black text-stone-900 text-base">{item.title}</h4>
                <p className="text-xs text-stone-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Large High-Impact Feature Showcase Block */}
      <div id="explore-lib" className="w-full bg-[#fdfaf6] py-16 lg:py-20 border-y border-stone-100">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Textual Column */}
          <div className="flex flex-col text-left max-w-xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ea3c24] mb-3">
              Online Book Copy
            </span>
            <h2 className="font-serif font-black text-stone-900 text-3xl sm:text-4xl lg:text-5xl leading-tight mb-8">
              We have The largest <br />
              <span className="text-stone-900 font-normal">Book library on the planet</span>
            </h2>

            {/* Structured bullet list from mockup */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-10 text-stone-700 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Scientific Department</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Audio Books</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Technical Literature</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Rare Manuscripts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Global Scholar Library</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ea3c24]" />
                <span>Classic Literature</span>
              </div>
            </div>

            <button
              id="feature-shop-now-btn"
              onClick={onShopNowClick}
              className="px-8 py-3.5 bg-[#111111] text-white font-bold text-xs uppercase tracking-widest rounded hover:bg-[#ea3c24] select-none transition-all active:scale-95 duration-200 self-start"
            >
              Shop Now
            </button>
          </div>

          {/* Right Tactile diagonal book mockups column */}
          <div className="relative w-full aspect-[4/3] flex items-center justify-center pt-8 sm:pt-0">
            
            {/* Shadow decoration behind books */}
            <div className="absolute w-[440px] h-4 bg-stone-900/10 blur-xl rounded-full translate-y-36 rotate-12" />

            <div className="relative w-[380px] h-[300px]">
              {/* Back Overlapping Book ("K W PADLEY" or Padley Book) */}
              {bookPadley && (
                <div
                  className="absolute left-4 top-8 w-44 h-[260px] rounded-r-lg shadow-2xl transform orbit-1 hover:scale-105 hover:-translate-y-2 transition-all duration-300 z-10 cursor-pointer flex flex-col justify-between p-4"
                  style={{ background: bookPadley.coverBg }}
                  onClick={() => onQuickView(bookPadley)}
                >
                  <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 to-transparent" />
                  
                  <div className="flex justify-between items-start text-white text-[8px] font-mono opacity-60">
                    <span>ARCHITECT</span>
                    <span>PADLEY</span>
                  </div>

                  {/* Elegant gold foil style typography details */}
                  <div className="border-t border-b border-white/10 py-3 flex flex-col items-center">
                    <p className="font-serif text-white font-black text-xs text-center tracking-wide uppercase">
                      K W Padley
                    </p>
                    <div className="w-3.5 h-0.5 bg-amber-400 my-1.5" />
                    <p className="text-[7.5px] text-amber-300 font-mono text-center">CHRONICLES</p>
                  </div>

                  <div className="text-center text-white/50 text-[6.5px] font-mono">
                    EDITION VOL. IV
                  </div>
                </div>
              )}

              {/* Front Overlapping Book ("Flawless Diana" by Reg Carr with stamp) */}
              {bookDiana && (
                <div
                  className="absolute right-4 top-0 w-48 h-[280px] rounded-r-lg shadow-[0_25px_35px_-12px_rgba(0,0,0,0.4)] transform rotate-12 translate-y-2 hover:rotate-[10deg] hover:-translate-y-1 transition-all duration-300 z-20 cursor-pointer flex flex-col justify-between p-4 relative"
                  style={{ background: bookDiana.coverBg }}
                  onClick={() => onQuickView(bookDiana)}
                >
                  <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/40 to-transparent z-25" />
                  
                  {/* Gold Label badge as shown in mockup */}
                  <div className="absolute -top-3 -right-3 z-30 w-11 h-11 bg-amber-400 rounded-full flex items-center justify-center font-bold text-[#111111] text-[9px] uppercase border-2 border-white shadow-md animate-pulse">
                    GOLD
                  </div>

                  <div className="flex justify-between items-start text-white text-[9px] font-mono opacity-70">
                    <span>REG CARR</span>
                    <span>LITERARY</span>
                  </div>

                  <div className="flex flex-col items-center my-auto py-1 border-y border-white/10">
                    <p className="font-serif text-white text-base tracking-tight font-medium text-center leading-tight">
                      Flawless Diana
                    </p>
                    <div className="w-6 h-[1.5px] bg-[#ea3c24] my-2" />
                    <p className="text-[8px] text-[#e2e8f0] font-mono italic text-center">Reg Carr</p>
                  </div>

                  <div className="flex justify-between items-center text-[7.5px] font-mono text-white/60">
                    <span>978-CLASSIC</span>
                    <span>DUNKI</span>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
