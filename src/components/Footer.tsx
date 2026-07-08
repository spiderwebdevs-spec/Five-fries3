/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MapPin, Clock, Mail, Shield, Sparkles, Heart, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  setActivePage: (page: PageId) => void;
}

const instagramPosts = [
  {
    tag: '#LahoreSpiced',
    description: "Spicing up DHA with Lahore's thickest cut, crunchiest, gold-dusted Loaded Fries! 🍟🔥",
    likes: '1.2k',
    comments: '84',
    gradient: 'from-[#FF4B2E] via-[#FF8F00] to-[#FFC72C]'
  },
  {
    tag: '#DynamiteSauce',
    description: 'Drowned in our secret signature spicy Dynamite & Dragon drizzles. Who needs napkins? 🥵💧',
    likes: '942',
    comments: '112',
    gradient: 'from-[#9C27B0] via-[#E1306C] to-[#FF4B2E]'
  },
  {
    tag: '#MidnightCravings',
    description: 'Open until 2:00 AM! Serving hot, gold spuds to satisfy those late-night desires. 🏍️🌙',
    likes: '1.5k',
    comments: '159',
    gradient: 'from-[#1A237E] via-[#4A148C] to-[#E1306C]'
  },
  {
    tag: '#PackagesMall',
    description: 'Spotted at our Packages Mall food court outlet! Double-fried, zero regrets. ✨👀',
    likes: '1.1k',
    comments: '73',
    gradient: 'from-[#FFC72C] via-[#FF8F00] to-[#E1306C]'
  }
];

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  
  const handleLinkClick = (pageId: PageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
  };

  return (
    <footer className="bg-bg-surface border-t border-white/5 relative overflow-hidden">
      
      {/* Decorative top ambient glow */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-24 bg-accent-gold/10 rounded-full blur-[80px]" />
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-24 bg-accent-fire/10 rounded-full blur-[80px]" />

      {/* Dynamic Animated Instagram Grill Section */}
      <div className="border-b border-white/5 bg-black/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-accent-gold uppercase tracking-widest mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-fire animate-ping" />
                <span>Follow us @fivefries2025</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-text-primary">
                LAHORE'S HOTTEST <span className="text-accent-fire font-black">INSTAGRAM</span> FEED
              </h2>
            </div>
            
            <motion.a
              href="https://www.instagram.com/fivefries2025?igsh=dTIwcTQ2dTAzOXVx"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(225, 48, 108, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#E1306C] via-[#C13584] to-[#F77737] text-white font-semibold text-xs tracking-wider uppercase shadow-lg transition-all"
            >
              <Instagram size={16} className="animate-bounce" />
              <span>FOLLOW THE CRUNCH</span>
              <ExternalLink size={12} />
            </motion.a>
          </div>

          {/* Grid of Mock Instagram Posts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post, idx) => (
              <motion.a
                key={idx}
                href="https://www.instagram.com/fivefries2025?igsh=dTIwcTQ2dTAzOXVx"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 bg-bg-primary flex flex-col justify-end p-4 shadow-md"
              >
                {/* Visual Accent Gradient representing the image */}
                <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-20 group-hover:opacity-35 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

                {/* Grid Overlay / Vibe Pattern */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:16px_16px]" />

                {/* Instagram Badge */}
                <div className="absolute top-3 right-3 z-20 h-7 w-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white/80 group-hover:text-[#E1306C] group-hover:scale-110 transition-all duration-300">
                  <Instagram size={14} />
                </div>

                {/* Post Info / Metadata */}
                <div className="relative z-20 flex flex-col gap-1.5">
                  <span className="text-[10px] font-mono text-accent-gold font-bold uppercase tracking-wider">{post.tag}</span>
                  <p className="text-xs text-text-primary/95 font-medium line-clamp-2 leading-relaxed group-hover:text-white transition-colors duration-200">
                    {post.description}
                  </p>
                  
                  {/* Stats Footer on Hover */}
                  <div className="flex items-center gap-3.5 mt-1 pt-1.5 border-t border-white/5 text-[10px] text-text-muted font-mono">
                    <span className="flex items-center gap-1 group-hover:text-accent-fire transition-colors">
                      <Heart size={11} className="fill-current" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 group-hover:text-accent-cool transition-colors">
                      <MessageCircle size={11} className="fill-current" /> {post.comments}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Logo size={44} animateRotation={true} />
              <span className="font-display text-2xl tracking-wide text-text-primary">
                FIVE <span className="text-accent-gold">FRIES</span>
              </span>
            </div>
            
            <p className="text-sm text-text-muted leading-relaxed">
              Serving Lahore’s crispiest, sauciest, most unapologetically loaded fries. Double-fried for maximum crunch and smothered in our custom-made Dynamite and Dragon sauces.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-accent-gold font-mono">
              <Sparkles size={14} />
              <span>LAHORE, PAKISTAN</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-lg tracking-wider text-text-primary border-b border-white/5 pb-2">
              QUICK NAVIGATION
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'menu', label: 'Interactive Menu' },
                { id: 'story', label: 'Our Cheeky Story' },
                { id: 'locations', label: 'Locations & Hours' },
                { id: 'reviews', label: 'Customer Reviews' },
                { id: 'contact', label: 'Order & Contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id as PageId)}
                    className="text-text-muted hover:text-accent-gold transition-colors duration-200 text-left hover:translate-x-1 duration-300 flex items-center gap-1"
                  >
                    <span>🍟</span> {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Order */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-lg tracking-wider text-text-primary border-b border-white/5 pb-2">
              VISIT & CALL US
            </h3>
            
            <div className="flex flex-col gap-3.5 text-sm text-text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} className="text-accent-gold shrink-0 mt-0.5" />
                <span>
                  DHA Lahore &amp; Packages Mall, Lahore, Pakistan
                </span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Phone size={18} className="text-accent-gold shrink-0" />
                <a href="tel:+923334264333" className="hover:text-text-primary transition-colors">
                  +92 333 4264333
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={18} className="text-accent-cool shrink-0" />
                <a href="mailto:order@fivefries.pk" className="hover:text-text-primary transition-colors">
                  order@fivefries.pk
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Hours & Socials */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-lg tracking-wider text-text-primary border-b border-white/5 pb-2">
              OPERATIONAL HOURS
            </h3>
            
            <div className="flex flex-col gap-3 text-sm text-text-muted">
              <div className="flex items-start gap-2.5">
                <Clock size={18} className="text-accent-gold mt-0.5 shrink-0" />
                <div>
                  <div className="text-text-primary font-semibold">Open Daily</div>
                  <div>12:00 PM - 2:00 AM</div>
                  <div className="text-xs text-accent-fire mt-1">Midnight Cravings Covered!</div>
                </div>
              </div>
            </div>

            {/* Social Icons with glowing colors */}
            <div className="mt-2">
              <div className="text-xs font-mono text-text-muted mb-2">FOLLOW THE CRUNCH:</div>
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.instagram.com/fivefries2025?igsh=dTIwcTQ2dTAzOXVx" 
                  target="_blank" 
                  rel="noreferrer"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-[#E1306C] hover:border-[#E1306C]/50 hover:bg-[#E1306C]/10 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a 
                  href="https://facebook.com/fivefries" 
                  target="_blank" 
                  rel="noreferrer"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/10 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="https://wa.me/923334264333" 
                  target="_blank" 
                  rel="noreferrer"
                  className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-[#25D366] hover:border-[#25D366]/50 hover:bg-[#25D366]/10 transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.156 0-5.723 2.57-5.723 5.73 0 1.29.428 2.48 1.157 3.45l-.759 2.78 2.841-.745a5.694 5.694 0 002.484.582c3.157 0 5.725-2.57 5.725-5.73 0-3.16-2.568-5.717-5.725-5.717zm3.1 8.12c-.144.4-.828.783-1.144.825-.286.037-.657.056-1.071-.077-.253-.082-.572-.218-.97-.39-1.696-.73-2.775-2.46-2.86-2.573-.083-.113-.676-.902-.676-1.72 0-.82.428-1.22.583-1.39.155-.17.34-.213.454-.213.113 0 .227.003.326.008.106.005.25.016.39.354.145.348.5.1.22.585.115-.22-.387-.075.642.146.54.17.892.426 1.05.7.158.272.158.498.079.657-.08.16-.316.255-.658.423z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Brand Stat Badges */}
        <div className="mt-12 flex flex-wrap gap-3 items-center justify-start border-t border-white/5 pt-8">
          <div className="stat-badge text-text-primary">
            <span>📍</span>
            <span>DHA &amp; PACKAGES MALL</span>
          </div>
          <div className="stat-badge text-text-primary">
            <span>⏰</span>
            <span className="text-accent-fire font-bold">OPEN UNTIL 2 AM</span>
          </div>
          <div className="stat-badge text-text-primary">
            <span>📞</span>
            <span>+92 333 4264333</span>
          </div>
          <div className="stat-badge text-text-primary">
            <span>💬</span>
            <span className="text-text-muted">"Best Dynamite sauce in town!"</span>
          </div>
          <div className="stat-badge text-text-primary">
            <span>🏍️</span>
            <span className="text-accent-cool font-bold">FAST BIKE DISPATCH</span>
          </div>
        </div>

        {/* Separator */}
        <div className="my-8 border-t border-white/5" />

        {/* Copyright, Credits and Accents */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} FIVE FRIES Lahore. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-1.5 bg-bg-primary py-1 px-3 rounded-full border border-white/5">
            <Heart size={10} className="text-accent-fire fill-current animate-pulse" />
            <span>Made with authentic Lahori spices & love</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleLinkClick('contact')} 
              className="hover:text-accent-gold transition-colors flex items-center gap-1"
            >
              <Shield size={12} className="text-accent-cool" />
              Privacy Policy
            </button>
            <span className="text-white/10">|</span>
            <span>v1.2.0-PROD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
