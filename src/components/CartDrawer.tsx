/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CartItem, CheckoutDetails } from '../types';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Ticket, Calendar, DollarSign, Check, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [orderSuccessful, setOrderSuccessful] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<number>(0); // e.g. 0.20 for 20%
  const [promoError, setPromoError] = useState('');
  const [promoSuccessMsg, setPromoSuccessMsg] = useState('');
  const [orderId, setOrderId] = useState('');

  // Checkout inputs
  const [formData, setFormData] = useState<CheckoutDetails>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccessMsg('');
    if (promoCode.toUpperCase() === 'DUNKI20') {
      setActiveDiscount(0.20);
      setPromoSuccessMsg('Promo DUNKI20 applied! 20% discount recorded.');
    } else {
      setPromoError('Invalid coupon. Try using promo DUNKI20 instead!');
    }
  };

  const handleInputChange = (field: keyof CheckoutDetails, val: string) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  // Currencies formatting
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
    }).format(value);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.book.price * item.quantity), 0);
  const discountVal = subtotal * activeDiscount;
  const deliveryVal = subtotal > 150 ? 0 : 9.95; // Free over 150
  const finalTotal = subtotal - discountVal + deliveryVal;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API connection delay
    const code = 'DNK-' + Math.floor(Math.random() * 90000 + 10000);
    setOrderId(code);
    setOrderSuccessful(true);
    setIsCheckoutMode(false);
  };

  const handleFinishAndReset = () => {
    setOrderSuccessful(false);
    setIsCheckoutMode(false);
    onClearCart();
    onClose();
    // Reset form details
    setFormData({
      fullName: '',
      email: '',
      address: '',
      city: '',
      zipCode: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
    });
    setPromoCode('');
    setActiveDiscount(0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex justify-end z-50">
      {/* Click outside backdrop close handles */}
      <div className="absolute inset-0 z-10" onClick={onClose} />

      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.35 }}
        className="relative z-20 w-full max-w-md bg-white h-full shadow-2xl flex flex-col font-sans"
      >
        
        {/* Header segment */}
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#ea3c24]" />
            <h3 className="font-serif font-black text-stone-900 text-lg">My Shopping Basket</h3>
            <span className="text-xs bg-stone-100 px-2 py-0.5 rounded font-mono font-bold">{cartItems.length}</span>
          </div>
          <button
            id="close-cart-btn"
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-50 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Basket Successful Order Receipt display */}
        {orderSuccessful ? (
          <div className="flex-1 p-6 flex flex-col justify-between items-center text-center overflow-y-auto">
            <div className="my-auto space-y-5">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest font-bold text-[#ea3c24] bg-red-50 px-2 py-0.5 rounded uppercase">Simulated Receipt</span>
                <h4 className="font-serif font-black text-stone-950 text-xl pt-2">Thank you for your order!</h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">Your literary packages are checked by the Dunki team. A digital invoice copy was forwarded.</p>
              </div>

              {/* Technical invoice layout decoration */}
              <div className="bg-stone-50 border border-stone-100 rounded-xl p-5 text-left text-xs font-mono max-w-sm w-full divide-y divide-stone-200/60 leading-relaxed">
                <div className="pb-3 flex justify-between">
                  <span className="text-stone-400">Order Reference</span>
                  <span className="font-bold text-stone-850">{orderId}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-stone-400">Recipient Name</span>
                  <span className="font-bold text-stone-750">{formData.fullName}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-stone-400">Secure Destination</span>
                  <span className="font-bold text-stone-750">{formData.city}, UK</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-stone-400">Shipped Items Count</span>
                  <span className="font-bold text-stone-750">{cartItems.reduce((acc, item) => acc + item.quantity, 0)} books</span>
                </div>
                <div className="pt-3 flex justify-between font-bold text-[#ea3c24]">
                  <span>Amount Debited</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>
              <p className="text-[9px] text-[#ea3c24] font-semibold tracking-wider uppercase font-mono animate-pulse flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500 fill-amber-300" /> Free bookmark included!
              </p>
            </div>

            <button
              id="receipt-finish-btn"
              onClick={handleFinishAndReset}
              className="w-full py-3.5 rounded bg-stone-950 hover:bg-[#ea3c24] text-white font-bold text-xs uppercase tracking-widest transition-colors active:scale-95 duration-200"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          /* ELSE Cart contents */
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {cartItems.length === 0 ? (
              <div className="flex-1 p-8 flex flex-col justify-center items-center text-center">
                <div className="w-14 h-14 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center text-stone-400 mb-4 shadow-inner">
                  <ShoppingBag className="w-6 h-6 opacity-60" />
                </div>
                <h4 className="font-serif font-black text-stone-900 text-lg">Your basket is empty</h4>
                <p className="text-xs text-stone-500 mt-1 max-w-xs">Scan Dunki’s collection and add top favorites to initialize your checkout stack.</p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 rounded bg-[#ea3c24] text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-900 transition-colors"
                >
                  Start Reading
                </button>
              </div>
            ) : (
              /* Items are loaded */
              <div className="flex-1 flex flex-col justify-between overflow-hidden">
                
                {/* Scrollable listing */}
                {!isCheckoutMode ? (
                  <div className="flex-1 overflow-y-auto p-5 divide-y divide-stone-100">
                    
                    {/* Welcome details */}
                    <div className="bg-stone-50 border border-stone-100 p-3 rounded-lg text-xs flex items-center justify-between text-stone-600 mb-4">
                      <span>Pro-tip: enter promo <b>DUNKI20</b></span>
                      <span className="text-[10px] bg-amber-400/20 text-amber-900 px-1 py-0.2 rounded font-mono font-bold animate-pulse">20% OFF</span>
                    </div>

                    {cartItems.map((item) => (
                      <div key={item.book.id} id={`cart-row-${item.book.id}`} className="py-4 flex gap-4 first:pt-0">
                        {/* Book Mini Cover */}
                        <div 
                          className="w-12 h-18 rounded shadow flex flex-col justify-between p-1.5 text-white shrink-0"
                          style={{ background: item.book.coverBg }}
                        >
                          <div className="h-0.5 bg-white/10" />
                          <p className="font-serif text-[6.5px] font-black text-center line-clamp-2 leading-[1]">{item.book.title}</p>
                          <div className="h-0.5 bg-white/10" />
                        </div>

                        {/* Title details */}
                        <div className="flex-1 text-left flex flex-col justify-between min-w-0">
                          <div>
                            <h4 className="text-xs font-serif font-bold text-stone-900 truncate leading-snug">{item.book.title}</h4>
                            <p className="text-[11px] text-[#ea3c24] mt-0.5 font-mono">{item.book.author}</p>
                          </div>

                          {/* Controls row */}
                          <div className="flex items-center justify-between mt-1.5 font-mono">
                            <div className="flex items-center border border-stone-200 rounded overflow-hidden text-[11px] bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.book.id, Math.max(1, item.quantity - 1))}
                                className="px-1.5 py-0.5 text-stone-500 hover:bg-stone-50 active:bg-stone-100"
                              >
                                &minus;
                              </button>
                              <span className="px-2 font-bold text-stone-800">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.book.id, item.quantity + 1)}
                                className="px-1.5 py-0.5 text-stone-500 hover:bg-stone-50 active:bg-stone-100"
                              >
                                &#43;
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-xs font-bold text-stone-800 shrink-0">
                                {formatPrice(item.book.price * item.quantity)}
                              </span>
                              <button
                                id={`remove-item-${item.book.id}`}
                                onClick={() => onRemoveItem(item.book.id)}
                                className="text-stone-300 hover:text-stone-500 hover:bg-stone-50 p-1 rounded transition-colors"
                                title="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Checkout Mode Form */
                  <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-left">
                    <div className="bg-stone-50 border border-[#ea3c24]/20 p-3.5 rounded-xl">
                      <p className="text-xs font-serif font-black text-stone-900">Dunki Secure Gateway</p>
                      <p className="text-[10px] text-stone-500 font-mono mt-0.5">Please populate address fields below. All test details are accepted.</p>
                    </div>

                    <div className="space-y-3 font-mono">
                      <div>
                        <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">Customer Full Name</label>
                        <input
                          id="checkout-name-input"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          placeholder="John Steinbeck"
                          className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">Email Coordinates</label>
                        <input
                          id="checkout-email-input"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="reader@dunki-classics.co.uk"
                          className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">Street Address</label>
                        <input
                          id="checkout-address-input"
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          placeholder="123 Pall Mall Street"
                          className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3.5">
                        <div>
                          <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">City</label>
                          <input
                            id="checkout-city-input"
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            placeholder="London"
                            className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">Zip Code</label>
                          <input
                            id="checkout-zip-input"
                            type="text"
                            required
                            value={formData.zipCode}
                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                            placeholder="SW1A 1AA"
                            className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                          />
                        </div>
                      </div>

                      {/* Mock credit card simulation */}
                      <div className="pt-3 border-t border-stone-100">
                        <label className="text-[9px] uppercase tracking-wider text-stone-450 font-bold block mb-1">Safe Mock Card Number</label>
                        <input
                          id="checkout-card-input"
                          type="text"
                          required
                          pattern="\d{16}"
                          maxLength={16}
                          value={formData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value.replace(/\D/g, ''))}
                          placeholder="4111 2222 3333 4444 (16 digits)"
                          className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3.5">
                        <div>
                          <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">Expiry Date</label>
                          <input
                            id="checkout-expiry-input"
                            type="text"
                            required
                            maxLength={5}
                            value={formData.cardExpiry}
                            onChange={(e) => handleInputChange('cardExpiry', e.target.value)}
                            placeholder="12/28"
                            className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-1">CVV Security</label>
                          <input
                            id="checkout-cvv-input"
                            type="password"
                            required
                            maxLength={3}
                            value={formData.cardCvv}
                            onChange={(e) => handleInputChange('cardCvv', e.target.value.replace(/\D/g, ''))}
                            placeholder="777"
                            className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded focus:outline-none focus:border-[#ea3c24]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Back to basket button */}
                    <button
                      type="button"
                      id="back-to-basket-btn"
                      onClick={() => setIsCheckoutMode(false)}
                      className="w-full py-2.5 mt-3 rounded border border-stone-200 text-stone-600 hover:bg-stone-50 text-xs font-mono font-bold uppercase transition-all"
                    >
                      &larr; Back to Basket Review
                    </button>

                    {/* Submit checkout hidden trigger container */}
                    <button type="submit" id="form-submit-trigger" className="hidden" />
                  </form>
                )}

                {/* Bottom summaries metrics */}
                <div className="p-5 border-t border-stone-100 bg-stone-50/50">
                  
                  {/* Coupon module */}
                  {!isCheckoutMode && (
                    <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4 font-mono">
                      <input
                        id="promo-code-input"
                        type="text"
                        placeholder="Coupon DUNKI20"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 text-xs px-3 py-2 bg-white border border-stone-200 rounded focus:outline-none"
                      />
                      <button
                        id="apply-promo-btn"
                        type="submit"
                        className="px-4 py-2 rounded bg-stone-900 text-white font-bold text-xs hover:bg-[#ea3c24] select-none transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {promoSuccessMsg && (
                    <p className="text-[10px] text-emerald-600 font-mono mb-3 text-left font-semibold">{promoSuccessMsg}</p>
                  )}
                  {promoError && (
                    <p className="text-[10px] text-red-500 font-mono mb-3 text-left font-semibold">{promoError}</p>
                  )}

                  {/* Calculations breakdown */}
                  <div className="space-y-2 text-xs font-mono text-stone-600 border-b border-stone-100 pb-3">
                    <div className="flex justify-between">
                      <span>Items Subtotal</span>
                      <span className="font-bold text-stone-900">{formatPrice(subtotal)}</span>
                    </div>
                    {activeDiscount > 0 && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Discount Coupon</span>
                        <span>&minus;{formatPrice(discountVal)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Carriage</span>
                      <span className="font-bold text-stone-900">
                        {deliveryVal === 0 ? 'FREE' : formatPrice(deliveryVal)}
                      </span>
                    </div>
                  </div>

                  {/* Final Total Display */}
                  <div className="flex justify-between items-baseline pt-3.5 mb-5">
                    <span className="font-serif font-black text-stone-900 text-sm">Basket Estimated Total</span>
                    <span className="font-serif font-black text-stone-950 text-xl">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>

                  {/* Complete Order Buttons */}
                  {!isCheckoutMode ? (
                    <button
                      id="proceed-checkout-btn"
                      onClick={() => setIsCheckoutMode(true)}
                      className="w-full py-4 rounded bg-[#ea3c24] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#111] active:scale-95 transition-all text-center flex items-center justify-center gap-2"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      id="complete-checkout-btn"
                      onClick={() => {
                        const trigger = document.getElementById('form-submit-trigger');
                        if (trigger) trigger.click();
                      }}
                      className="w-full py-4 rounded bg-emerald-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-emerald-700 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Process Secure Order</span>
                    </button>
                  )}
                </div>

              </div>
            )}
          </div>
        )}

      </motion.div>
    </div>
  );
}
