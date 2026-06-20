/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BookReview {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  originalPrice?: number;
  price: number;
  rating: number;
  reviewsCount: number;
  coverImage?: string;
  coverBg: string; // Tailind gradient or solid color, e.g., 'from-teal-600 to-teal-800' or '#112233'
  category: 'fiction' | 'science' | 'mystery' | 'romance' | 'literature' | 'all';
  isSale: boolean;
  isFavourite: boolean;
  isBestseller: boolean;
  saleEndTime?: string; // ISO String or future timestamp
  badge?: string; // "SALE", "NEW", "MUST"
  isbn: string;
  pages: number;
  publisher: string;
  publishDate: string;
  dimensions: string;
  description: string;
  reviews: BookReview[];
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface JournalPost {
  id: string;
  title: string;
  date: string;
  commentsCount: number;
  image: string;
  excerpt: string;
  content: string;
}

export interface CheckoutDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}
