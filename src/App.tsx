/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { BOOKS, JOURNAL_POSTS } from './data';
import { Book, CartItem } from './types';
import Hero from './components/Hero';
import Features from './components/Features';
import PromoBanners from './components/PromoBanners';
import BookCard from './components/BookCard';
import Journal from './components/Journal';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BookDetailsModal from './components/BookDetailsModal';
import { Sparkles, ArrowRight, Heart, Star, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['1', '2']); // Initial mock wishlisted books
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGenre, setActiveGenre] = useState<string>('all');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Custom interactive visual notification when books are added to cart
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add items to shopping basket
  const handleAddToCart = (book: Book, qty: number = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.book.id === book.id);
      if (existing) {
        return prevItems.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevItems, { book, quantity: qty }];
    });
    
    showToast(`Added "${book.title}" to cart!`);
    setIsCartOpen(true); // Auto fluid open so user sees checkout slide out
  };

  // Adjust basket quantities
  const handleUpdateCartQuantity = (id: string, qty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.book.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  // Remove basket item
  const handleRemoveCartItem = (id: string) => {
    const item = cartItems.find(i => i.book.id === id);
    if (item) {
      setCartItems((prev) => prev.filter((i) => i.book.id !== id));
      showToast(`Removed "${item.book.title}" from cart.`);
    }
  };

  // Reset basket
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist controls
  const handleToggleWishlist = (id: string) => {
    const targetBook = BOOKS.find(b => b.id === id);
    if (wishlist.includes(id)) {
      setWishlist((prev) => prev.filter((item) => item !== id));
      if (targetBook) showToast(`Removed "${targetBook.title}" from wishlist.`);
    } else {
      setWishlist((prev) => [...prev, id]);
      if (targetBook) showToast(`Saved "${targetBook.title}" to wishlist!`);
    }
  };

  // Triggering the Wishlist filter as a layout state
  const handleWishlistOpen = () => {
    if (wishlist.length === 0) {
      showToast("Your Wishlist catalog has no items yet!");
      return;
    }
    // Set active filtering to showcase only book IDs saved in wishlist
    showToast("Displaying Saved Books!");
    const firstSaved = BOOKS.find(b => wishlist.includes(b.id));
    if (firstSaved) {
      // Prompt user visually
      const section = document.getElementById('customer-favorites');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll smoothly down to the book grid
  const handleShopNowNav = () => {
    const grid = document.getElementById('customer-favorites');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Dynamic book sorting and searching
  const filteredBooks = useMemo(() => {
    return BOOKS.filter((book) => {
      const matchSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchGenre = activeGenre === 'all' || book.category === activeGenre;

      return matchSearch && matchGenre;
    });
  }, [searchTerm, activeGenre]);

  // "Customer's Favourite" grid entries
  const favoritesList = useMemo(() => {
    return filteredBooks.filter((b) => b.isFavourite);
  }, [filteredBooks]);

  // "Bestselling Books" grid entries
  const bestsellerList = useMemo(() => {
    return filteredBooks.filter((b) => b.isBestseller);
  }, [filteredBooks]);

  return (
    <div id="dunki-root" className="min-h-screen flex flex-col bg-white overflow-hidden relative">
      
      {/* Floating alert toast notifications */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-white px-5 py-3 rounded-full text-xs font-mono font-bold flex items-center gap-2 md:gap-3 shadow-2xl border border-stone-800"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Header navigation and upper Hero segments */}
      <Hero
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
        favouriteCount={wishlist.length}
        onWishlistOpen={handleWishlistOpen}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeGenre={activeGenre}
        onSelectGenre={setActiveGenre}
        onShopNowClick={handleShopNowNav}
      />

      {/* Value proposition USP icons bar */}
      <Features
        onShopNowClick={handleShopNowNav}
        onQuickView={setSelectedBook}
        featuredBooks={BOOKS}
      />

      {/* 1. SECTION: Customer's Favourite */}
      <section id="customer-favorites" className="w-full bg-white pt-10 pb-16 scroll-mt-6 border-b border-stone-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header as displayed in image */}
          <div className="flex items-end justify-between mb-10 pb-4 border-b border-stone-100">
            <div className="text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ea3c24] mb-1.5 block">
                Selected by Editors
              </span>
              <h2 className="font-serif font-black text-stone-900 text-2xl lg:text-3xl tracking-tight">
                Customer's Favourite
              </h2>
            </div>

            {/* View All Books / Filters reset */}
            <button
              id="view-all-books-fav"
              onClick={() => {
                setActiveGenre('all');
                setSearchTerm('');
                handleShopNowNav();
              }}
              className="px-5 py-2 rounded bg-stone-950 text-white font-mono font-bold text-[11px] uppercase tracking-wider hover:bg-[#ea3c24] active:scale-95 transition-all"
            >
              View All Books
            </button>
          </div>

          {/* Empty Search state */}
          {favoritesList.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-stone-400 font-mono text-sm italic">No books matched your criteria in favorites. Scroll tags or reset search!</p>
              <button 
                onClick={() => { setSearchTerm(''); setActiveGenre('all'); }}
                className="mt-4 px-4 py-2 rounded border border-stone-200 text-xs font-bold font-mono text-stone-600 hover:bg-stone-50 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Book Cards grid conforming to image aesthetics with countdown timers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
            {favoritesList.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onQuickView={setSelectedBook}
                onAddToCart={(b) => handleAddToCart(b, 1)}
                onToggleFavourite={handleToggleWishlist}
                isWishlisted={wishlist.includes(book.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Promos segment: Christmas theme emerald panel + Set at $1 */}
      <PromoBanners onShopNowClick={handleShopNowNav} />

      {/* 2. SECTION: Bestselling Books as pictured in layout */}
      <section id="bestselling-books" className="w-full bg-white py-16 scroll-mt-6 border-t border-stone-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex items-end justify-between mb-10 pb-4 border-b border-stone-100">
            <div className="text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ea3c24] mb-1.5 block">
                Top Sales Records
              </span>
              <h2 className="font-serif font-black text-stone-900 text-2xl lg:text-3xl tracking-tight">
                Bestselling Books
              </h2>
            </div>

            <button
              id="view-all-books-bestseller"
              onClick={() => {
                setActiveGenre('all');
                setSearchTerm('');
                handleShopNowNav();
              }}
              className="px-5 py-2 rounded bg-stone-950 text-white font-mono font-bold text-[11px] uppercase tracking-wider hover:bg-[#ea3c24] active:scale-95 transition-all"
            >
              View All Books
            </button>
          </div>

          {/* Empty Search state */}
          {bestsellerList.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-stone-400 font-mono text-sm italic">No books match criteria in bestsellers. Reset parameters to browse entire collection.</p>
            </div>
          )}

          {/* Bestseller Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
            {bestsellerList.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onQuickView={setSelectedBook}
                onAddToCart={(b) => handleAddToCart(b, 1)}
                onToggleFavourite={handleToggleWishlist}
                isWishlisted={wishlist.includes(book.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Read Our Journal section with 3 customized blogs and detail reader modals */}
      <Journal posts={JOURNAL_POSTS} />

      {/* Multi-column Footer */}
      <Footer />

      {/* Slide-out checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Quick View detailed card overlay modal */}
      <AnimatePresence>
        {selectedBook && (
          <BookDetailsModal
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
            onAddToCart={handleAddToCart}
            onToggleFavourite={handleToggleWishlist}
            isWishlisted={wishlist.includes(selectedBook.id)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
