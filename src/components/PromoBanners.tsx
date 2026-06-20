/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowRight } from 'lucide-react';

interface PromoBannersProps {
  onShopNowClick: () => void;
}

export default function PromoBanners({
  onShopNowClick,
}: PromoBannersProps) {
  return (
    <section className="w-full bg-white py-12">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Responsive Grid layout from image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column Banners (Christmas Sale) - Takes up 2 columns in desktop */}
          <div 
            onClick={onShopNowClick}
            className="md:col-span-2 relative h-56 rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between p-8 text-white select-none shadow hover:shadow-xl hover:border-stone-200 transition-all duration-300"
            style={{ backgroundColor: '#134e3a', backgroundImage: 'radial-gradient(circle at top right, #166534, #14532d)' }}
          >
            {/* SVG Festive Hanging Ornaments Decoration */}
            <div className="absolute top-0 right-10 flex gap-4 pointer-events-none opacity-40">
              {/* Ornament line 1 */}
              <div className="flex flex-col items-center">
                <div className="w-[1px] h-10 bg-white/50" />
                <div className="w-4 h-4 rounded-full bg-amber-400" />
              </div>
              {/* Ornament line 2 */}
              <div className="flex flex-col items-center">
                <div className="w-[1px] h-16 bg-white/50" />
                <div className="w-3 h-3 rounded-full bg-[#ea3c24]" />
              </div>
              {/* Ornament line 3 */}
              <div className="flex flex-col items-center">
                <div className="w-[1px] h-8 bg-white/50" />
                <div className="w-5 h-5 rounded-full bg-amber-300 flex items-center justify-center text-[8px] text-[#111] font-bold">&#10038;</div>
              </div>
            </div>

            {/* Content Top */}
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300 font-bold">Limited Promotion</span>
            </div>

            {/* Content Center */}
            <div className="text-left my-auto">
              <h3 className="font-serif font-black text-3xl sm:text-4xl tracking-tight mb-2">
                CHRISTMAS <br />
                <span className="font-normal opacity-90 text-white">Sale</span>
              </h3>
              <p className="text-xs text-stone-200 uppercase tracking-widest font-mono">
                save up to 55% off
              </p>
            </div>

            {/* Content Bottom */}
            <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold tracking-wider group-hover:gap-2.5 transition-all">
              <span>EXPLORE WINTER FESTIVAL</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            
            {/* Soft decorative snowflakes pattern in CSS */}
            <div className="absolute bottom-4 right-6 text-2xl opacity-20 pointer-events-none select-none">&#10052;</div>
            <div className="absolute top-6 left-1/3 text-xl opacity-10 pointer-events-none select-none">&#10052;</div>
          </div>

          {/* Right Column Banner (BOOKS SET At $1) - Takes up 1 column */}
          <div
            onClick={onShopNowClick}
            className="relative h-56 rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between p-8 text-white select-none shadow hover:shadow-xl transition-all duration-300 bg-[#0f172a]"
          >
            {/* Top Tag details */}
            <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-bold self-start bg-white/10 px-2 py-0.5 rounded">
              BUNDLE DEALS
            </span>

            {/* Central Typography and Visual overlays */}
            <div className="text-center my-auto flex flex-col items-center">
              <h3 className="font-serif font-black text-2xl tracking-normal mb-1">
                BOOKS SET
              </h3>
              <div className="flex items-baseline gap-1 bg-[#ea3c24] px-4 py-1.5 rounded-full text-white shadow-md transform rotate-2 group-hover:rotate-0 transition-transform">
                <span className="text-xs uppercase font-mono tracking-widest font-bold">At</span>
                <span className="text-2xl font-serif font-black">£1</span>
              </div>
            </div>

            {/* Bottom details links */}
            <p className="text-[10px] text-stone-300 font-mono tracking-wider text-center flex items-center justify-center gap-1 group-hover:text-white">
              View Bundles <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
