/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Book, JournalPost } from './types';

// Let's generate dynamic future date so the live ticking timer stays active
const getFutureDate = (days: number, hours: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours);
  return d.toISOString();
};

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Mystery Of The Dark Village',
    author: 'John Steinbeck',
    price: 821.61,
    rating: 4.8,
    reviewsCount: 142,
    coverBg: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', // Slate dark premium
    category: 'mystery',
    isSale: false,
    isFavourite: true,
    isBestseller: false,
    badge: 'HOT',
    isbn: '978-0143039433',
    pages: 412,
    publisher: 'Dunki Editorial & Classics',
    publishDate: 'September 12, 2021',
    dimensions: '5.2 x 1.1 x 8.0 inches',
    description: 'An atmospheric, haunting tale set in an isolated settlement where old folklore and modern secrets clash. Steinbeck’s signature deep character studies bring alive the mysterious fog and the silent conflicts of the villagers.',
    reviews: [
      { id: 'r1', user: 'Clarissa M.', rating: 5, comment: 'Astonishing atmosphere. You feel the damp air and the dread of the dark village key by key.', date: 'May 14, 2026' },
      { id: 'r2', user: 'Arthur K.', rating: 4, comment: 'Steinbeck’s prose is as always unmatched, though the pacing starts slow.', date: 'June 02, 2026' }
    ]
  },
  {
    id: '2',
    title: 'Our Family Mysteries Ever',
    author: 'James Patterson',
    originalPrice: 80.00,
    price: 59.00,
    rating: 4.5,
    reviewsCount: 98,
    coverBg: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)', // Vibrant blue
    category: 'mystery',
    isSale: true,
    isFavourite: true,
    isBestseller: true,
    saleEndTime: getFutureDate(22, 14), // dynamic future days
    badge: 'SALE',
    isbn: '978-0316499842',
    pages: 360,
    publisher: 'Grand Central Publishing',
    publishDate: 'June 18, 2023',
    dimensions: '5.5 x 0.9 x 8.2 inches',
    description: 'A relentless thriller surrounding generations of hidden wealth, dramatic blackmails, and a private detective who is forced to choose between the secrets of his own family or bringing an architect of chaos to justice.',
    reviews: [
      { id: 'r3', user: 'David L.', rating: 5, comment: 'Unbeatable Patterson page-turner! Highly recommended for weekend reading.', date: 'April 22, 2026' }
    ]
  },
  {
    id: '3',
    title: 'Secrets of the Velvet Quill',
    author: 'Ernest Hemingway',
    price: 471.46,
    rating: 4.9,
    reviewsCount: 204,
    coverBg: 'linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)', // Burgundy red
    category: 'literature',
    isSale: false,
    isFavourite: true,
    isBestseller: false,
    isbn: '978-0684801223',
    pages: 520,
    publisher: 'Scribner Classics',
    publishDate: 'March 15, 1952',
    dimensions: '6.0 x 1.4 x 9.0 inches',
    description: 'This posthumously compiled volume chronicles Hemingway’s private correspondence, unpublished short fragments, and annotations on writing craftsmanship, revealing the intense discipline behind his iceberg theory.',
    reviews: [
      { id: 'r4', user: 'Sonia V.', rating: 5, comment: 'A foundational peek into the raw soul of Ernest. Pure gold.', date: 'June 05, 2026' }
    ]
  },
  {
    id: '4',
    title: 'Kaleidoscope Chronicles Book',
    author: 'Michael Crichton',
    originalPrice: 250.00,
    price: 230.78,
    rating: 4.7,
    reviewsCount: 115,
    coverBg: 'linear-gradient(135deg, #0f766e 0%, #115e59 100%)', // Deep emerald
    category: 'science',
    isSale: true,
    isFavourite: true,
    isBestseller: true,
    badge: 'SALE',
    isbn: '978-0062403629',
    pages: 440,
    publisher: 'HarperCollins Publishers',
    publishDate: 'November 09, 2022',
    dimensions: '5.8 x 1.2 x 8.5 inches',
    description: 'An speculative sci-fi masterwork where micro-technology, high-dimensional physics, and neural networks create a digital kaleidoscope that starts reshaping physical reality. High stakes and incredibly researched.',
    reviews: [
      { id: 'r5', user: 'Nicholas T.', rating: 4, comment: 'Mindbending physics meets classic Crichton thriller-pacing.', date: 'May 30, 2026' }
    ]
  },
  {
    id: '5',
    title: 'First Love Shadows of Nebula',
    author: 'John Graham',
    price: 92.60,
    rating: 4.3,
    reviewsCount: 64,
    coverBg: 'linear-gradient(135deg, #db2777 0%, #be185d 100%)', // Deep magenta-rose
    category: 'romance',
    isSale: false,
    isFavourite: false,
    isBestseller: true,
    isbn: '978-1400030651',
    pages: 310,
    publisher: 'Anchor Books',
    publishDate: 'August 04, 2023',
    dimensions: '5.0 x 0.8 x 7.8 inches',
    description: 'A stellar romance set against a generational interstellar migratory fleet. Two navigators with polarized political allegiances find connection while charting a course through a dangerous glowing nebula.',
    reviews: []
  },
  {
    id: '6',
    title: 'Love in Bloom Timeless Wisdom',
    author: 'Octavia E. Butler',
    price: 92.60,
    rating: 4.8,
    reviewsCount: 312,
    coverBg: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)', // Terracotta orange
    category: 'literature',
    isSale: false,
    isFavourite: false,
    isBestseller: true,
    badge: 'NEW',
    isbn: '978-0807083109',
    pages: 288,
    publisher: 'Beacon Press',
    publishDate: 'February 21, 2024',
    dimensions: '5.2 x 0.7 x 8.0 inches',
    description: 'A poetic exploration of memory, biological symbiosis, and survival. Octavia Butler blends emotional prose and visionary societal foresight to depict a community rediscovering empathy in a post-cataclysmic garden.',
    reviews: [
      { id: 'r6', user: 'Gabrielle F.', rating: 5, comment: 'Unbelievably rich. Deeply philosophical and comforting all at once.', date: 'June 19, 2026' }
    ]
  },
  {
    id: '7',
    title: 'The Flawed Diana',
    author: 'Reg Carr',
    price: 184.20,
    rating: 4.6,
    reviewsCount: 88,
    coverBg: 'linear-gradient(135deg, #0369a1 0%, #0f172a 100%)', // Deep ocean navy
    category: 'literature',
    isSale: false,
    isFavourite: false,
    isBestseller: false,
    isbn: '978-1501160837',
    pages: 382,
    publisher: 'Simon & Schuster',
    publishDate: 'January 10, 2024',
    dimensions: '6.0 x 1.0 x 9.0 inches',
    description: 'A gripping narrative of aristocratic society, classic masterpieces, and a portrait of a woman named Diana whose hidden diary changes a grand museum’s destiny forever.',
    reviews: []
  },
  {
    id: '8',
    title: 'K W PADLEY: Chronicles',
    author: 'K. W. Padley',
    price: 295.00,
    rating: 4.9,
    reviewsCount: 154,
    coverBg: 'linear-gradient(135deg, #14b8a6 0%, #0f172a 100%)', // Teal-black gradient
    category: 'mystery',
    isSale: false,
    isFavourite: false,
    isBestseller: false,
    isbn: '978-0525539186',
    pages: 495,
    publisher: 'Penguin Press',
    publishDate: 'October 11, 2023',
    dimensions: '6.2 x 1.3 x 9.2 inches',
    description: 'A masterpiece compiling years of architectural field notes, deep exploration studies of ancient structures, and the dark psychological reflections of a lone field-researcher cataloging fading towns.',
    reviews: []
  }
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: 'b1',
    title: 'Miracle morning with Book shopify',
    date: '28 October, 2023',
    commentsCount: 0,
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Explore how starting your day with deliberate reading patterns can enhance focus, cognitive capabilities, and establish a centered mental state.',
    content: `Starting your morning with reading instead of scrolling social media is a powerful strategy to re-claim control of your focus. At Dunki, we believe literature is the ultimate slow-cooked intelligence. 

When you read a physical book or study high-quality literature during the first golden hour of your day, your brain enters an alpha-wave state similar to meditation. 

Here is our 3-step ritual to establish your own book-centered morning:
1. **The Silent Corner**: Remove all digital devices from your morning sanctuary. Keep a cup of amber tea and your next read in reach.
2. **20-Page Commitment**: Don't force speed. Commit to just 20 deliberate pages of fiction or philosophy daily.
3. **Journal Key Concepts**: Note your favorite thoughts instantly. A velvet quill or graphite pencil helps anchor the lessons in your long-term memory.`
  },
  {
    id: 'b2',
    title: 'Best Book store shopify theme ever',
    date: '28 October, 2023',
    commentsCount: 2,
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600',
    excerpt: 'An inside look at our design choices, typography selection, clean spacing, and modern grid frameworks that power the Dunki bookstore UX.',
    content: `Great commerce architectures are not created by default choices or cluttered templates. The secret behind Dunki is meticulous layout, editorial typography pairings, and spacious layout structures.

When building an online bookstore, the book covers must remain the stars of the show. If your storefront is crowded with blinking banner graphics, popups, and telemetry logs, the user loses their literary appetite. 

Key design elements that make a bookstore convert beautifully:
1. **Color Contrast & Breathing Room**: Warm off-whites (like cream/ivory #fdfaf6) reduce eye strain compared to harsh full-white screens.
2. **Editorial Typography**: Big classic serif display headings (such as Playfair Display) evoke the feelings of old physical libraries and tactile luxury.
3. **Interactive 3D Bindings**: Designing high-quality book animations that react in real-time when hovered establishes instant sensory pleasure for book lovers.`
  },
  {
    id: 'b3',
    title: 'Top 5 Book for World Summit 2023',
    date: '28 October, 2023',
    commentsCount: 15,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    excerpt: 'Our curated list of essential books covering high-dimensional physics, collaborative society, and modern agricultural wisdom discussed at the Summit.',
    content: `The Global Summit highlighted several key systemic bottlenecks in digital privacy, climate management, and human communication. Remarkably, some of the most profound answers came from authors publishing dense physical literature.

Here are the Top 5 books that stood out and are available in Dunki’s collection:
1. **The Quantum Heist by Arthur C. Clarke**: A brilliant exposition of algorithmic trust.
2. **Love in Bloom by Octavia E. Butler**: Redefining communities through mutual ecological symbiosis.
3. **Secrets of the Velvet Quill**: Hemingway’s letters remind us of the persistence needed during tough eras.
4. **Our Family Mysteries by Patterson**: Examining systemic legal architectures through suspense.
5. **Mystery Of The Dark Village**: A beautiful allegorical illustration of community trust during crises.`
  }
];
