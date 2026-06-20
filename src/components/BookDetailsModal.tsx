/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Book, BookReview } from '../types';
import { X, Star, ShoppingBag, BookOpen, Calendar, HelpCircle, Heart, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface BookDetailsModalProps {
  book: Book;
  onClose: () => void;
  onAddToCart: (book: Book, quantity: number) => void;
  onToggleFavourite: (id: string) => void;
  isWishlisted: boolean;
}

type FormatOption = 'hardcover' | 'paperback' | 'kindle';

export default function BookDetailsModal({
  book,
  onClose,
  onAddToCart,
  onToggleFavourite,
  isWishlisted,
}: BookDetailsModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<FormatOption>('hardcover');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  
  // Custom Reviews State
  const [reviewsList, setReviewsList] = useState<BookReview[]>(book.reviews);
  const [newReviewer, setNewReviewer] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const formatPrices = {
    hardcover: book.price,
    paperback: book.price * 0.7, // Discounted
    kindle: Math.min(book.price * 0.35, 12.99), // Digital pricing
  };

  const handleApplyReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewer.trim() || !newComment.trim()) return;

    const addedReview: BookReview = {
      id: `custom-r-${Date.now()}`,
      user: newReviewer,
      rating: newRating,
      comment: newComment,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    };

    setReviewsList([addedReview, ...reviewsList]);
    setNewReviewer('');
    setNewComment('');
    setNewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  const currentPrice = formatPrices[selectedFormat];

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
    }).format(value);
  };

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl max-w-4xl w-full p-6 md:p-8 overflow-hidden shadow-2xl border border-stone-100 flex flex-col md:flex-row gap-8 relative max-h-[90vh] overflow-y-auto"
      >
        {/* Absolute Close */}
        <button
          id="close-quickview-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-[#ea3c24] hover:bg-stone-50 rounded-full transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. Spine & Cover display section on left */}
        <div className="flex flex-col items-center gap-4 w-full md:w-2/5 shrink-0">
          <div 
            className="w-52 h-80 rounded-r-xl shadow-2xl relative flex flex-col justify-between p-5 text-white transform hover:scale-[1.02] transition-transform duration-300 select-none overflow-hidden"
            style={{ background: book.coverBg }}
          >
            {/* Soft binding highlights */}
            <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-black/40 to-transparent z-10" />
            
            {/* Badge details */}
            <div className="flex justify-between items-center text-[10px] font-mono tracking-widest opacity-80 z-10">
              <span className="uppercase">{book.category}</span>
              <span>LIMITED ED.</span>
            </div>

            {/* Middle decorative emblem */}
            <div className="my-auto py-4 border-y border-white/10 text-center relative z-10">
              <h3 className="font-serif font-black text-lg leading-tight mb-2">
                {book.title}
              </h3>
              <div className="w-8 h-[2px] bg-[#ea3c24] mx-auto my-2" />
              <p className="text-xs italic font-mono opacity-80">{book.author}</p>
            </div>

            {/* Bottom details */}
            <div className="flex justify-between items-center text-[8px] opacity-60 font-mono z-10">
              <span>DUNKI DESIGNED</span>
              <span>ISBN PROTECT</span>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="w-full grid grid-cols-2 gap-3 text-left">
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-100 font-mono">
              <p className="text-[9px] text-stone-400 uppercase tracking-widest font-bold">Total Pages</p>
              <p className="text-sm font-semibold text-stone-800 mt-1 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-[#ea3c24]" />
                {book.pages}
              </p>
            </div>
            <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-100 font-mono">
              <p className="text-[9px] text-stone-400 uppercase tracking-widest font-bold">Release Date</p>
              <p className="text-[11px] font-semibold text-stone-700 mt-1 flex items-center gap-1 leading-none">
                <Calendar className="w-3.5 h-3.5 text-[#ea3c24]" />
                {book.publishDate.split(', ')[1] || book.publishDate}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Text Details on right */}
        <div className="flex-1 text-left flex flex-col">
          {/* Header */}
          <div className="mb-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#ea3c24]">
              {book.author}
            </span>
            <h2 className="font-serif font-black text-stone-900 text-2xl lg:text-3xl tracking-tight mt-1 mb-2">
              {book.title}
            </h2>

            {/* Quick reviews summary */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(book.rating)
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-stone-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-700 font-mono">{book.rating}</span>
              <span className="text-xs text-stone-400 font-mono">({reviewsList.length} global ratings)</span>
            </div>
          </div>

          {/* Pricing structure formatted */}
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-2xl font-serif font-black text-stone-900">
              {formatPrice(currentPrice)}
            </span>
            {book.originalPrice && selectedFormat === 'hardcover' && (
              <span className="text-sm text-stone-400 line-through">
                {formatPrice(book.originalPrice)}
              </span>
            )}
            <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-stone-400 ml-2">
              VAT included / Free tracking
            </span>
          </div>

          {/* Tab Navigation (Details vs Interactive Reviews) */}
          <div className="flex gap-4 border-b border-stone-100 mb-5 text-xs font-mono font-bold uppercase tracking-wider">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-2 border-b-2 transition-colors ${
                activeTab === 'details' ? 'border-[#ea3c24] text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'
              }`}
            >
              Description & Details
            </button>
            <button
              id="details-reviews-tab-btn"
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 border-b-2 transition-colors flex items-center gap-1.5 ${
                activeTab === 'reviews' ? 'border-[#ea3c24] text-stone-900' : 'border-transparent text-stone-400 hover:text-stone-600'
              }`}
            >
              <span>Reader Reviews</span>
              <span className="bg-stone-100 px-1.5 py-0.2 rounded text-[10px]">{reviewsList.length}</span>
            </button>
          </div>

          {/* TAB 1: Specs and Description */}
          {activeTab === 'details' && (
            <div className="flex-1 space-y-5">
              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-stone-50/50 p-4 rounded-xl border border-stone-100/50">
                {book.description}
              </p>

              {/* Book design details table */}
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs border-t border-stone-100 pt-4 font-mono">
                <div className="flex justify-between py-1 border-b border-stone-50">
                  <span className="text-stone-400">Publisher</span>
                  <span className="font-semibold text-stone-700 text-right">{book.publisher}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-50">
                  <span className="text-stone-400">ISBN-10</span>
                  <span className="font-semibold text-stone-700">{book.isbn.substring(4, 14)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-50">
                  <span className="text-stone-400">Format Scope</span>
                  <span className="font-semibold text-stone-700">Digital / Print</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-50">
                  <span className="text-stone-400">Dimensions</span>
                  <span className="font-semibold text-stone-700 text-right">{book.dimensions}</span>
                </div>
              </div>

              {/* Formats Selection */}
              <div className="pt-2">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 mb-3">
                  Choose Available Format:
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { key: 'hardcover', label: 'Hardcover print', desc: 'Smyth-Sewn layout' },
                    { key: 'paperback', label: 'Paperback book', desc: 'Classic lightweight' },
                    { key: 'kindle', label: 'E-Book / PDF', desc: 'Instant download' }
                  ] as const).map((format) => (
                    <button
                      key={format.key}
                      id={`format-tab-${format.key}`}
                      onClick={() => setSelectedFormat(format.key)}
                      className={`flex flex-col items-start p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        selectedFormat === format.key
                          ? 'border-[#ea3c24] bg-red-50/5'
                          : 'border-stone-100 bg-stone-50/30 hover:bg-stone-50'
                      }`}
                    >
                      <span className="text-xs font-bold text-stone-800">{format.label}</span>
                      <span className="text-[10px] text-stone-400 mt-1 leading-none">{format.desc}</span>
                      <span className="text-xs font-bold text-[#ea3c24] mt-2 leading-none">
                        {formatPrice(formatPrices[format.key])}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Dynamic Customer Reviews Block */}
          {activeTab === 'reviews' && (
            <div className="flex-1 flex flex-col gap-6 max-h-[400px] overflow-y-auto pr-1">
              {/* Form to submit review */}
              <form onSubmit={handleApplyReview} className="bg-[#fcf9f5] p-4 rounded-xl border border-stone-100">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700 mb-3">Add Your Reader Review</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input
                    id="reviewer-name-input"
                    type="text"
                    placeholder="Your Full Name"
                    value={newReviewer}
                    onChange={(e) => setNewReviewer(e.target.value)}
                    required
                    className="w-full p-2.5 bg-white border border-stone-200 rounded text-xs focus:outline-none focus:border-[#ea3c24]"
                  />
                  <div className="flex items-center gap-2 bg-white px-3 py-1 border border-stone-200 rounded">
                    <span className="text-xs text-stone-400 font-mono">Rating:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setNewRating(val)}
                          className="p-0.5 text-amber-400 hover:scale-110 active:scale-95 transition-transform"
                        >
                          <Star className={`w-3.5 h-3.5 ${val <= newRating ? 'fill-amber-400' : 'text-stone-200'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <textarea
                  id="reviewer-comment-input"
                  placeholder="Share details on Steinbeck’s pacing or the narrative composition..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  rows={2}
                  className="w-full p-2.5 bg-white border border-stone-200 rounded text-xs focus:outline-none focus:border-[#ea3c24] mb-3"
                />
                
                <div className="flex justify-between items-center">
                  {reviewSuccess ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold font-mono">
                      <Check className="w-4 h-4 bg-emerald-100 rounded-full p-0.5" />
                      <span>Review posted successfully!</span>
                    </div>
                  ) : <span className="text-[10px] text-stone-400 font-mono">All reviews undergo moderation guidelines.</span>}
                  
                  <button
                    id="submit-review-btn"
                    type="submit"
                    className="px-5 py-2 rounded bg-stone-900 text-white hover:bg-[#ea3c24] font-bold text-xs font-mono transition-colors active:scale-95"
                  >
                    Post Review
                  </button>
                </div>
              </form>

              {/* Reviews listing */}
              <div className="space-y-4">
                {reviewsList.length === 0 ? (
                  <p className="text-stone-400 text-xs italic text-center py-6 font-mono">No reader reviews yet for this limited edition. Be the first!</p>
                ) : (
                  reviewsList.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-stone-50 border border-stone-100 flex flex-col gap-2">
                      <div className="flex justify-between items-start font-mono">
                        <div>
                          <p className="text-xs font-bold text-stone-800">{rev.user}</p>
                          <p className="text-[10px] text-stone-400 italic mt-0.5">{rev.date}</p>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-stone-600 text-xs leading-relaxed whitespace-pre-wrap">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Interactive Buy Drawer Controls Footer */}
          <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between gap-4 font-mono">
            {/* Quantity Selector */}
            <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-white shrink-0">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-2.5 text-stone-600 hover:bg-stone-50 active:bg-stone-100 font-bold transition-all"
              >
                &minus;
              </button>
              <span className="px-4 font-bold text-stone-800 text-sm select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-2.5 text-stone-600 hover:bg-stone-50 active:bg-stone-100 font-bold transition-all"
              >
                &#43;
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex-1 flex gap-3">
              <button
                id="details-add-to-cart-btn"
                onClick={() => {
                  // Simulate buying multiple
                  onAddToCart(book, quantity);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded bg-[#ea3c24] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#d02c15] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
              <button
                id="details-wishlist-btn"
                onClick={() => onToggleFavourite(book.id)}
                className={`p-3 rounded border flex items-center justify-center transition-all ${
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-500'
                    : 'border-stone-200 text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                }`}
                title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
