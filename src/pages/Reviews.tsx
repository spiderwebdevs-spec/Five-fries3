/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Plus, CheckCircle, Flame, User, Send } from 'lucide-react';
import { ReviewItem } from '../types';
import { REVIEWS_DATA, RATING_STATS } from '../data/reviewData';
import { Tilt3D } from '../components/Tilt3D';
import { Text3D } from '../components/Text3D';
import { ScrollPop } from '../components/ScrollPop';

export const Reviews: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Review Form States
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Auto cheeky owner replies depending on Star Rating chosen
  const generateCheekyReply = (ratingVal: number, name: string): string => {
    const firstName = name.trim().split(' ')[0] || 'Veeray';
    switch (ratingVal) {
      case 5:
        return `Veeray ${firstName}! You have blessed our fryer today! 🍟🧿 Hearing this from you is what keeps our fires boiling till 2 AM. Come back soon and we will make sure the sauce is stacked high for you! Thank you!`;
      case 4:
        return `Shukriya ${firstName}! Solid 4 stars! We are aiming for that 5th star next time. Tell us on your next order if you want extra garlic herb mayo or crispy onions on the house! 🙌`;
      case 3:
        return `Ah, ${firstName}! We hear you loud and clear. 3 stars means the flavor was there but something was missing. Was it the crispiness or did a delivery box trap too much steam? Let’s make it right next time! 💛`;
      case 2:
        return `Oh no, ${firstName}... This hurts our potato soul. 💔 A 2-star is a severe fry-sin on our part. Please WhatsApp us on +92 333 4264333 immediately. We want to know exactly what went wrong and send you a fresh box!`;
      case 1:
      default:
        return `Oi ${firstName}, this is a national emergency! 🚨 We apologized to the potato fields already, now we want to apologize to you. WhatsApp us on +92 333 4264333 with your contact info so the owner can sort this out personally!`;
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newReview: ReviewItem = {
      id: `rev-custom-${Date.now()}`,
      author: author.trim(),
      rating: rating,
      text: text.trim(),
      date: 'Just now',
      isLocalGuide: false,
      reply: generateCheekyReply(rating, author.trim())
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setSubmitted(true);
    
    // Reset form states after success message
    setTimeout(() => {
      setAuthor('');
      setRating(5);
      setText('');
      setSubmitted(false);
      setIsFormOpen(false);
    }, 3000);
  };

  return (
    <div className="w-full min-h-screen bg-bg-primary text-text-primary py-12 px-4 relative">
      
      {/* Background neon glows */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-accent-gold/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent-fire/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Star size={12} className="text-accent-gold fill-current" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              {RATING_STATS.average}★ FROM {RATING_STATS.totalReviews}+ REVIEWS
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none uppercase flex flex-col sm:flex-row items-center justify-center gap-x-3">
            <Text3D text="REVIEWS &" className="text-text-primary" delay={0.1} as="span" />
            <Text3D text="REPLIES" className="text-accent-gold" delay={0.3} as="span" />
          </h1>
          <p className="text-sm text-text-muted">
            We love praise, but we respect criticism even more. Here’s a raw, honest look at what Lahoris say about FIVE FRIES, and how we reply to them!
          </p>
        </div>

        {/* Stats breakdown block */}
        <ScrollPop direction="up">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-bg-surface p-8 sm:p-12 rounded-2xl border border-white/5 mb-12">
            
            {/* Rating big score */}
            <div className="md:col-span-4 flex flex-col items-center text-center gap-2 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0">
              <span className="text-6xl sm:text-7xl font-display text-accent-gold tracking-tighter">{RATING_STATS.average}★</span>
              <div className="flex text-accent-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className={i < Math.floor(RATING_STATS.average) ? 'fill-current text-accent-gold' : 'text-white/10'} 
                  />
                ))}
              </div>
              <span className="text-xs font-mono text-text-muted mt-1 uppercase">{RATING_STATS.totalReviews} TOTAL REVIEWS</span>
              <span className="text-[10px] text-accent-cool font-mono bg-bg-primary py-1 px-3 rounded-full mt-2">DHA &amp; Packages Mall</span>
            </div>

            {/* Rating horizontal percentages */}
            <div className="md:col-span-8 flex flex-col gap-3">
              {RATING_STATS.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-sm">
                  <span className="font-mono text-xs text-text-muted w-14 flex items-center gap-1">
                    {row.stars} <Star size={12} className="fill-current text-accent-gold" />
                  </span>
                  
                  {/* Horizontal Bar */}
                  <div className="flex-grow h-2.5 rounded-full bg-bg-primary overflow-hidden border border-white/5">
                    <div 
                      className={`h-full rounded-full ${
                        row.stars >= 4 ? 'bg-accent-gold' : row.stars === 3 ? 'bg-accent-cool' : 'bg-accent-fire'
                      }`}
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>

                  <span className="font-mono text-xs text-text-primary w-8 text-right">{row.percentage}%</span>
                </div>
              ))}
            </div>

          </div>
        </ScrollPop>

        {/* Call to leave a review button */}
        <div className="flex justify-between items-center mb-8 gap-4 flex-col sm:flex-row">
          <h3 className="font-display text-2xl tracking-wide text-text-primary">
            CUSTOMER CRITIQUE FEED
          </h3>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="w-full sm:w-auto h-12 px-6 rounded-xl bg-accent-gold text-bg-primary font-display text-lg tracking-wider font-bold shadow-[0_4px_15px_rgba(255,199,44,0.2)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus size={16} />
            WRITE A REVIEW
          </button>
        </div>

        {/* REVIEW SUBMIT FORM (COLLAPSIBLE) */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-accent-gold/20 bg-bg-surface">
                
                {submitted ? (
                  <motion.div 
                    initial={{ scale: 0.9 }} 
                    animate={{ scale: 1 }} 
                    className="flex flex-col items-center text-center py-8 gap-3"
                  >
                    <CheckCircle size={48} className="text-emerald-400 animate-bounce" />
                    <h4 className="font-display text-2xl text-emerald-400">REVIEW SUBMITTED SUCCESSFULLY!</h4>
                    <p className="text-xs text-text-muted max-w-sm">
                      Veeray! Your review has been added to our board. Look at the cheeky response the owner left you below!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                    <h4 className="font-display text-2xl text-accent-gold tracking-wide">LEAVE A CHEEKY REVIEW</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-1.5">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Zainab Butt"
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent-gold"
                        />
                      </div>
                      
                      {/* Star Rating Select */}
                      <div>
                        <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-1.5">Star Rating</label>
                        <div className="flex items-center gap-2 h-[46px] bg-bg-primary rounded-xl border border-white/10 px-4">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRating(star)}
                              className="text-text-muted hover:text-accent-gold transition-colors focus:outline-none"
                            >
                              <Star 
                                size={22} 
                                className={star <= rating ? 'text-accent-gold fill-current' : 'text-text-muted'} 
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Review Text */}
                    <div>
                      <label className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-1.5">Your Critique</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Say whatever you want. Be cheeky about the sauces, talk about the Lahore heat, praise the crunch, or complain about Saturday traffic. We want the truth!"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-sm focus:outline-none resize-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className="h-12 w-full rounded-xl bg-accent-gold text-bg-primary font-display text-sm sm:text-base md:text-xl tracking-wider font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={15} className="shrink-0" />
                      PUBLISH CHEEKY REVIEW
                    </motion.button>
                  </form>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FEED DISPLAY */}
        <div className="flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {reviewsList.map((rev, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                key={rev.id}
              >
                <ScrollPop delay={Math.min(index * 0.04, 0.25)} direction="up">
                  <Tilt3D scaleOnHover={1.015} maxRotate={6}>
                    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col gap-4 hover:border-accent-gold/20 hover:shadow-[0_12px_24px_rgba(0,0,0,0.4)] transition-all">
                      
                      {/* Review Header */}
                      <div className="flex justify-between items-start gap-4 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-bg-primary border border-white/10 flex items-center justify-center font-mono font-bold text-accent-gold">
                            {rev.author ? rev.author.charAt(0).toUpperCase() : <User size={16} />}
                          </div>
                          <div>
                            <h4 className="font-display text-xl text-text-primary tracking-wide flex items-center gap-1.5 leading-none">
                              {rev.author}
                              {rev.isLocalGuide && (
                                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-accent-gold/10 text-accent-gold border border-accent-gold/20">
                                  LOCAL GUIDE
                                </span>
                              )}
                            </h4>
                            <span className="text-[10px] font-mono text-text-muted">{rev.date} • Google review</span>
                          </div>
                        </div>

                        {/* Stars display */}
                        <div className="flex text-accent-gold">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              size={15} 
                              className={i < rev.rating ? 'fill-current text-accent-gold' : 'text-white/10'} 
                            />
                          ))}
                        </div>
                      </div>

                      {/* Review Body Text */}
                      <p className="text-sm text-text-muted leading-relaxed font-light">
                        "{rev.text}"
                      </p>

                      {/* FIVE FRIES CHEEKY REPLY BLOCK */}
                      {rev.reply && (
                        <div className="bg-bg-primary/60 border-l-2 border-accent-gold p-4 rounded-r-xl flex flex-col gap-2 mt-2">
                          <div className="flex items-center gap-1.5">
                            <div className="h-5 w-5 bg-accent-gold rounded-full flex items-center justify-center font-display text-[9px] text-bg-primary font-extrabold">
                              5F
                            </div>
                            <span className="text-[10px] font-mono font-bold text-accent-gold tracking-widest uppercase">
                              OWNER RESPONSE FROM FIVE FRIES
                            </span>
                          </div>
                          <p className="text-xs text-text-primary leading-relaxed italic font-light pl-1">
                            "{rev.reply}"
                          </p>
                        </div>
                      )}

                    </div>
                  </Tilt3D>
                </ScrollPop>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
