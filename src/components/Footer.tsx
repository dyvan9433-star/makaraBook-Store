/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="about-info" className="w-full bg-[#111111] text-stone-300 text-xs py-14 font-sans border-t border-stone-800">
      
      {/* 4-Column Grid layout from image */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 text-left border-b border-stone-800 pb-12 mb-10">
        
        {/* About Info */}
        <div className="space-y-4">
          <h4 className="font-serif font-black text-white text-sm tracking-wide uppercase">About Info</h4>
          <p className="text-stone-400 leading-relaxed text-xs max-w-xs">
            Dunki is a bespoke literary collective dedicated to preserving fine print, rare manuscripts, and classic folklore. Based in central London, we curate exquisite volumes for discerning collectors globally.
          </p>
          <div className="space-y-2.5 pt-2 text-stone-400 font-mono">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#ea3c24] shrink-0" />
              <span>Address: 123 Pall Mall, London England</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#ea3c24]" />
              <span className="hover:text-white transition-colors cursor-pointer">Email: support@dunki-classics.co.uk</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#ea3c24]" />
              <span>Phone: (012) 345 6789</span>
            </div>
          </div>
        </div>

        {/* Information links */}
        <div className="space-y-4">
          <h4 className="font-serif font-black text-white text-sm tracking-wide uppercase">Information</h4>
          <ul className="space-y-3 font-mono text-stone-400">
            <li><a href="#about-info" className="hover:text-[#ea3c24] transition-colors">Contact us</a></li>
            <li><a href="#about-info" className="hover:text-[#ea3c24] transition-colors">About us</a></li>
            <li><a href="#about-info" className="hover:text-[#ea3c24] transition-colors">Terms &amp; Conditions</a></li>
            <li><a href="#about-info" className="hover:text-[#ea3c24] transition-colors">Gift Vouchers</a></li>
            <li><a href="#explore-lib" className="hover:text-[#ea3c24] transition-colors">Bestsellers</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-serif font-black text-white text-sm tracking-wide uppercase">Quick Links</h4>
          <ul className="space-y-3 font-mono text-stone-400">
            <li><button className="hover:text-[#ea3c24] transition-colors">My Account</button></li>
            <li><a href="#explore-lib" className="hover:text-[#ea3c24] transition-colors">Shopping cart</a></li>
            <li><button className="hover:text-[#ea3c24] transition-colors">Wishlist Catalog</button></li>
            <li><a href="#journal" className="hover:text-[#ea3c24] transition-colors">Custom Link</a></li>
            <li><a href="#about-info" className="hover:text-[#ea3c24] transition-colors inline-flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Help Center</a></li>
          </ul>
        </div>

        {/* Follow Us On */}
        <div className="space-y-4">
          <h4 className="font-serif font-black text-white text-sm tracking-wide uppercase">Follow Us On</h4>
          <ul className="space-y-3.5 font-mono text-stone-400">
            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#ea3c24] transition-colors">
                <Facebook className="w-4 h-4 text-[#ea3c24]" />
                <span>Facebook</span>
              </a>
            </li>
            <li>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#ea3c24] transition-colors">
                <Twitter className="w-4 h-4 text-[#ea3c24]" />
                <span>Twitter</span>
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#ea3c24] transition-colors">
                <Instagram className="w-4 h-4 text-[#ea3c24]" />
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#ea3c24] transition-colors">
                <Youtube className="w-4 h-4 text-[#ea3c24]" />
                <span>Youtube</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright & Payments icons */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-6 text-stone-500 font-mono text-[10.5px]">
        
        <p className="text-center sm:text-left leading-relaxed">
          Copyright &copy; {new Date().getFullYear()} Dunki | Built with Dunki by Team90Degree
        </p>

        {/* Dynamic Vector Payment badges from mockup */}
        <div className="flex items-center gap-2">
          {/* Visa */}
          <div className="w-10 h-6 bg-[#2d3748] rounded border border-stone-800 flex items-center justify-center p-1 text-[8px] text-white font-bold tracking-tight">
            VISA
          </div>
          {/* Mastercard */}
          <div className="w-10 h-6 bg-[#2d3748] rounded border border-stone-800 flex items-center justify-center p-1 text-[8px] text-white font-bold">
            MC
          </div>
          {/* Paypal */}
          <div className="w-10 h-6 bg-[#2d3748] rounded border border-stone-800 flex items-center justify-center p-1 text-[8px] text-white font-bold italic">
            PayPal
          </div>
          {/* Amex */}
          <div className="w-10 h-6 bg-[#2d3748] rounded border border-stone-800 flex items-center justify-center p-1 text-[8px] text-white font-bold tracking-tight">
            AMEX
          </div>
          {/* Apple Pay */}
          <div className="w-10 h-6 bg-[#2d3748] rounded border border-stone-800 flex items-center justify-center p-1 text-[8px] text-white font-bold">
            Pay
          </div>
        </div>

      </div>

    </footer>
  );
}
