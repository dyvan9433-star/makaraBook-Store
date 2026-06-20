/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { JournalPost } from '../types';
import { Calendar, MessageCircle, X, ArrowUpRight, Share2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JournalProps {
  posts: JournalPost[];
}

export default function Journal({ posts }: JournalProps) {
  const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const handleToggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="journal" className="w-full bg-[#fdfaf6] py-16 scroll-mt-2 border-t border-stone-100">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10 pb-5 border-b border-stone-200/60">
          <div className="text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#ea3c24] mb-2 block">
              Our Chronicles
            </span>
            <h2 className="font-serif font-black text-stone-900 text-3xl">
              Read Our Journal
            </h2>
          </div>
          
          <button 
            onClick={() => setSelectedPost(posts[0])}
            className="flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-stone-900 border-b-2 border-stone-900 pb-1 hover:text-[#ea3c24] hover:border-[#ea3c24] transition-all"
          >
            Read Editorial <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group flex flex-col bg-white overflow-hidden rounded-xl border border-stone-100 hover:shadow-lg hover:border-stone-200/60 transition-all duration-300 cursor-pointer text-left"
            >
              {/* Blog Image Frame with Zoom effect */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-stone-100">
                <img 
                  src={post.image} 
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 z-10">
                  <button 
                    onClick={(e) => handleToggleLike(post.id, e)}
                    className="p-1.5 rounded-full bg-white/90 text-stone-600 hover:text-rose-500 shadow-md transform active:scale-90 transition-all"
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedPosts[post.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Card Meta and details */}
              <div className="p-6 flex flex-col flex-1">
                {/* Meta details aligned to mockup (e.g. 28 October, 2023 - 0 comments) */}
                <div className="flex items-center gap-4 text-[11px] font-mono text-stone-400 mb-3.5">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                  </div>
                  <div className="w-[1px] h-3 bg-stone-200" />
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{post.commentsCount} comments</span>
                  </div>
                </div>

                <h3 className="font-serif font-black text-stone-900 text-base leading-snug tracking-tight mb-3 group-hover:text-[#ea3c24] transition-colors">
                  {post.title}
                </h3>

                <p className="text-stone-500 text-xs leading-relaxed line-clamp-3 mb-5">
                  {post.excerpt}
                </p>

                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1 group-hover:text-[#ea3c24] transition-colors mt-auto">
                  Read Article &rarr;
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Modern overlay Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-100 flex flex-col max-h-[90vh]"
            >
              {/* Header Visual */}
              <div className="relative w-full aspect-[21/9] bg-stone-100">
                <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                
                {/* Actions overlay */}
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 p-2 bg-white/90 text-stone-800 rounded-full hover:bg-white hover:text-[#ea3c24] shadow-md transition-colors z-20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Container */}
              <div className="p-8 overflow-y-auto flex-1 text-left">
                {/* Post Metadata details */}
                <div className="flex items-center gap-4 text-xs font-mono text-stone-400 mb-4">
                  <span>{selectedPost.date}</span>
                  <span className="w-1 h-1 bg-stone-300 rounded-full" />
                  <span>By Editorial Team</span>
                  <span className="w-1 h-1 bg-stone-300 rounded-full" />
                  <span>{selectedPost.commentsCount} Comments</span>
                </div>

                <h2 className="font-serif font-black text-stone-900 text-2xl sm:text-3xl leading-tight mb-6">
                  {selectedPost.title}
                </h2>

                {/* Simulated Article Body */}
                <div className="font-sans text-stone-600 text-sm leading-relaxed space-y-4 whitespace-pre-wrap">
                  {selectedPost.content}
                </div>

                {/* Footer of blog modal */}
                <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => handleToggleLike(selectedPost.id, e)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${
                        likedPosts[selectedPost.id] 
                          ? 'bg-rose-50 border-rose-200 text-rose-600' 
                          : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                      } transition-colors`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedPosts[selectedPost.id] ? 'fill-rose-500' : ''}`} />
                      <span>{likedPosts[selectedPost.id] ? 'Liked Post' : 'Like Post'}</span>
                    </button>
                    <button className="p-2 border border-stone-200 text-stone-600 rounded-full hover:bg-stone-50 transition-colors" title="Share article">
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2 rounded bg-stone-950 hover:bg-[#ea3c24] text-white font-bold text-xs transition-colors"
                  >
                    Close Article
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
