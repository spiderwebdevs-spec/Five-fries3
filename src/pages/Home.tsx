/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Sparkles, Flame, Star, Zap, ShoppingBag, MapPin, ArrowRight, Compass, ShieldAlert } from 'lucide-react';
import { PageId } from '../types';
import { Marquee } from '../components/Marquee';
import { Tilt3D } from '../components/Tilt3D';
import { Text3D } from '../components/Text3D';
import { usePerformanceAdaptive } from '../hooks/usePerformanceAdaptive';
import { ScrollPop } from '../components/ScrollPop';

interface HomeProps {
  setActivePage: (page: PageId) => void;
}

// Letter-by-letter neon lighting sequence component with lower brightness
const NeonWordmark: React.FC = () => {
  const firstWord = ['F', 'I', 'V', 'E'];
  const secondWord = ['F', 'R', 'I', 'E', 'S'];
  const shouldReduceMotion = useReducedMotion();
  const { disableHeavyEffects } = usePerformanceAdaptive();
  const isAdaptiveDisabled = shouldReduceMotion || disableHeavyEffects;

  return (
    <div className="flex flex-col items-center justify-center font-display select-none">
      <div className="flex flex-wrap justify-center gap-x-6 text-6xl sm:text-8xl md:text-9xl tracking-tight leading-none">
        
        {/* WORD 1: FIVE */}
        <div className="flex gap-1">
          {firstWord.map((letter, index) => (
            <motion.span
              key={`w1-${index}`}
              initial={{ opacity: 0, textShadow: 'none', color: '#1E293B' }}
              animate={isAdaptiveDisabled ? {
                opacity: 1,
                color: '#EAE5D8',
                textShadow: '0 0 10px rgba(255, 199, 44, 0.4)'
              } : { 
                opacity: [0, 1, 0.4, 1, 0.8, 1],
                color: '#EAE5D8',
                textShadow: [
                  'none',
                  '0 0 6px rgba(255, 199, 44, 0.3)',
                  'none',
                  '0 0 10px rgba(255, 199, 44, 0.4), 0 0 16px rgba(255, 199, 44, 0.2)',
                  '0 0 3px rgba(255, 199, 44, 0.3)',
                  '0 0 10px rgba(255, 199, 44, 0.4), 0 0 20px rgba(255, 199, 44, 0.2)'
                ]
              }}
              transition={isAdaptiveDisabled ? { duration: 0.3, delay: index * 0.05 } : {
                duration: 1.0,
                delay: index * 0.12,
                ease: 'easeInOut',
                times: [0, 0.2, 0.3, 0.6, 0.7, 1]
              }}
              className="inline-block relative cursor-default hover:text-accent-gold transition-colors duration-200"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* WORD 2: FRIES */}
        <div className="flex gap-1">
          {secondWord.map((letter, index) => {
            const isFlickeryLetter = letter === 'R' || letter === 'S';
            return (
              <motion.span
                key={`w2-${index}`}
                initial={{ opacity: 0, textShadow: 'none', color: '#1E293B' }}
                animate={isAdaptiveDisabled ? {
                  opacity: 1,
                  color: '#E2AC1B',
                  textShadow: '0 0 10px rgba(255, 199, 44, 0.3)'
                } : (isFlickeryLetter ? {
                  opacity: [0, 1, 0.5, 1, 0.9, 1, 0.7, 1],
                  color: '#E2AC1B',
                  textShadow: [
                    'none',
                    '0 0 8px rgba(255, 199, 44, 0.3)',
                    'none',
                    '0 0 12px rgba(255, 199, 44, 0.3), 0 0 24px rgba(255, 199, 44, 0.15)',
                    '0 0 3px rgba(255, 199, 44, 0.2)',
                    '0 0 12px rgba(255, 75, 46, 0.4), 0 0 24px rgba(255, 75, 46, 0.2)',
                    'none',
                    '0 0 10px rgba(255, 199, 44, 0.3), 0 0 20px rgba(255, 199, 44, 0.2)'
                  ]
                } : {
                  opacity: [0, 1, 0.3, 1, 0.7, 1],
                  color: '#E2AC1B',
                  textShadow: [
                    'none',
                    '0 0 8px rgba(255, 199, 44, 0.3)',
                    'none',
                    '0 0 12px rgba(255, 199, 44, 0.3), 0 0 20px rgba(255, 199, 44, 0.15)',
                    '0 0 3px rgba(255, 199, 44, 0.2)',
                    '0 0 10px rgba(255, 199, 44, 0.3), 0 0 20px rgba(255, 199, 44, 0.2)'
                  ]
                })}
                transition={isAdaptiveDisabled ? { duration: 0.3, delay: (4 + index) * 0.05 } : {
                  duration: 1.3,
                  delay: (4 + index) * 0.1,
                  ease: 'easeInOut',
                  times: [0, 0.15, 0.25, 0.5, 0.65, 0.8, 0.9, 1]
                }}
                className={`inline-block relative cursor-default ${
                  (isFlickeryLetter && !isAdaptiveDisabled) ? 'hover:animate-neon-pulse' : ''
                }`}
              >
                {letter}
              </motion.span>
            );
          })}
        </div>

      </div>
    </div>
  );
};

// Character-by-character text reveal animation component on button hover
const AnimatedButtonText: React.FC<{ text: string }> = ({ text }) => {
  const letters = text.split('');
  
  const containerVariants = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.03,
      }
    }
  };

  const letterVariants = {
    initial: { y: 0 },
    hover: { 
      y: [0, -4, 0],
      transition: { 
        duration: 0.35, 
        ease: 'easeInOut' 
      } 
    }
  };

  return (
    <motion.span 
      variants={containerVariants}
      className="inline-flex items-center justify-center flex-wrap"
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

// 3D Tilt Card component utilizing mouse interaction and Framer Motion spring physics
const SauceCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <ScrollPop direction="scale" tiltOnMobile={true}>
      <Tilt3D className={className} maxRotate={10} scaleOnHover={1.03} translateZValue="25px">
        {children}
      </Tilt3D>
    </ScrollPop>
  );
};

export const Home: React.FC<HomeProps> = ({ setActivePage }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const { disableHeavyEffects } = usePerformanceAdaptive();

  // Create subtle parallax transform values, disabled if user prefers reduced motion
  const watermarkY = useTransform(scrollY, [0, 600], [0, 80]);
  const glowY1 = useTransform(scrollY, [0, 600], [0, -30]);
  const glowY2 = useTransform(scrollY, [0, 600], [0, 35]);
  const badgeY1 = useTransform(scrollY, [0, 600], [0, -45]);
  const badgeY2 = useTransform(scrollY, [0, 600], [0, 50]);
  const badgeY3 = useTransform(scrollY, [0, 600], [0, -25]);

  const handleNavClick = (id: PageId) => {
    setActivePage(id);
    window.location.hash = id;
  };

  return (
    <div className="w-full flex flex-col overflow-hidden bg-bg-primary">
      
      {/* SECTION 1: HERO CONTAINER */}
      <section id="hero-section" ref={heroRef} className="relative min-h-[95vh] flex flex-col justify-center items-center px-4 pt-20 pb-32 md:pb-40 overflow-hidden border-b border-white/5">
        
        {/* Floating Steam/Particles (GPU-friendly transform + opacity only) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {(!disableHeavyEffects && !shouldReduceMotion) && [
            { id: 1, left: '15%', delay: 0, duration: 8, scale: 0.8 },
            { id: 2, left: '35%', delay: 1.5, duration: 10, scale: 1.2 },
            { id: 3, left: '50%', delay: 3, duration: 7, scale: 0.6 },
            { id: 4, left: '68%', delay: 0.5, duration: 9, scale: 1.0 },
            { id: 5, left: '85%', delay: 2, duration: 11, scale: 1.4 },
          ].map((part) => (
            <motion.div
              key={part.id}
              initial={{ y: '110%', opacity: 0, scale: part.scale }}
              animate={{
                y: '-10%',
                opacity: [0, 0.18, 0.18, 0],
                x: [0, 15, -15, 0]
              }}
              transition={{
                duration: part.duration,
                repeat: Infinity,
                delay: part.delay,
                ease: 'easeInOut'
              }}
              className="absolute w-12 h-12 bg-accent-gold/5 rounded-full blur-[24px]"
              style={{ left: part.left }}
            />
          ))}

          {/* Deep ambient red & gold spots mimicking the night storefront sign */}
          <motion.div 
            style={{ y: shouldReduceMotion ? 0 : glowY1 }}
            className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-[150px] pointer-events-none" 
          />
          <motion.div 
            style={{ y: shouldReduceMotion ? 0 : glowY2 }}
            className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent-fire/5 rounded-full blur-[120px] pointer-events-none" 
          />
          
          {/* Giant background watermark with breathing animation */}
          <motion.div 
            style={{ 
              x: '-50%',
              y: shouldReduceMotion ? '-50%' : watermarkY
            }}
            animate={{ 
              scale: [1, 1.06, 1],
              opacity: [0.015, 0.03, 0.015]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 font-display text-[14rem] sm:text-[24rem] pointer-events-none select-none text-text-primary z-0 leading-none"
          >
            FRIES
          </motion.div>

          {/* Live Floating Graphic Elements with Parallax Wrappers */}
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : badgeY1 }}
            className="absolute top-1/4 left-[8%] hidden lg:block z-10 pointer-events-none"
          >
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="h-12 w-12 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold"
            >
              <Sparkles size={20} className="animate-pulse" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: shouldReduceMotion ? 0 : badgeY2 }}
            className="absolute top-1/3 right-[10%] hidden lg:block z-10 pointer-events-none"
          >
            <motion.div
              animate={{ 
                y: [0, 18, 0],
                rotate: [0, -15, 15, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              className="h-10 w-10 rounded-full bg-accent-fire/10 border border-accent-fire/20 flex items-center justify-center text-accent-fire"
            >
              <Flame size={18} />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: shouldReduceMotion ? 0 : badgeY3 }}
            className="absolute bottom-1/4 left-[12%] hidden lg:block z-10 pointer-events-none"
          >
            <motion.div
              animate={{ 
                y: [0, -12, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2
              }}
              className="h-10 w-10 rounded-full bg-accent-cool/10 border border-accent-cool/20 flex items-center justify-center text-accent-cool"
            >
              <Star size={16} className="fill-current" />
            </motion.div>
          </motion.div>
        </div>

        {/* Left Side Decorative Vertical Text */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-12 items-center opacity-30 pointer-events-none select-none z-10">
          <div className="vertical-text font-display text-4xl text-text-primary">LAHORE</div>
          <div className="w-[1px] h-24 bg-gradient-to-b from-text-primary to-transparent" />
          <div className="vertical-text font-display text-4xl tracking-widest text-text-primary">FIVE FRIES</div>
        </div>

        {/* Right Side Decorative Vertical Text */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-12 items-center opacity-30 pointer-events-none select-none z-10">
          <div className="vertical-text font-display text-4xl text-accent-gold tracking-widest">LAHORE OUTLETS</div>
          <div className="w-[1px] h-24 bg-gradient-to-b from-accent-gold to-transparent" />
          <div className="vertical-text font-display text-4xl tracking-widest text-accent-gold">ESTD 2024</div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-6 sm:gap-8 px-4 pb-8 md:pb-16">
          
          {/* Accent Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full"
          >
            <Sparkles size={14} className="text-accent-gold animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-accent-gold">
              LAHORE'S SIGNATURE CRUNCH
            </span>
          </motion.div>

          {/* Glowing Marquee Wordmark */}
          <div className="py-2">
            <NeonWordmark />
          </div>

          {/* Catchy Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-lg sm:text-2xl text-text-primary max-w-2xl font-light leading-relaxed font-sans"
          >
            Double-fried crispy gold piled with tender chicken, melted cheddar, and <span className="text-accent-fire font-semibold">unapologetically bold</span> homemade sauces.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-6 sm:mt-8 mb-4 sm:mb-6 z-20"
          >
            <motion.button
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick('menu')}
              className="w-full sm:w-auto h-14 px-6 sm:px-8 rounded-xl bg-accent-gold text-bg-primary font-display text-base sm:text-lg md:text-xl tracking-wider font-bold shadow-[0_4px_25px_rgba(255,199,44,0.3)] hover:bg-[#FFD55A] hover:shadow-[0_4px_35px_rgba(255,199,44,0.45)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer overflow-hidden"
            >
              <ShoppingBag size={18} className="shrink-0" />
              <AnimatedButtonText text="EXPLORE OUR MENU" />
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300 shrink-0" />
            </motion.button>
            
            <motion.button
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick('locations')}
              className="w-full sm:w-auto h-14 px-6 sm:px-8 rounded-xl border border-white/10 bg-bg-surface/50 text-text-primary font-display text-base sm:text-lg md:text-xl tracking-wider font-bold hover:bg-bg-surface hover:border-accent-gold/50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer overflow-hidden"
            >
              <MapPin size={18} className="text-accent-gold shrink-0" />
              <AnimatedButtonText text="GET DIRECTIONS" />
            </motion.button>
          </motion.div>

        </div>
        
        {/* Scroll down mouse indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 opacity-60">
          <span className="text-[10px] font-mono tracking-widest text-text-muted uppercase">SCROLL FOR MORE CRUNCH</span>
          <div className="w-5 h-8 border-2 border-text-muted rounded-full p-1">
            <motion.div 
              animate={shouldReduceMotion ? { y: 0 } : { y: [0, 8, 0] }}
              transition={{ repeat: shouldReduceMotion ? 0 : Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-accent-gold rounded-full"
            />
          </div>
        </div>

      </section>

      {/* SECTION 2: STATS BAR */}
      <motion.section 
        id="stats-section" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-40px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15
            }
          }
        }}
        className="bg-bg-surface py-8 border-y border-white/5 relative z-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            {/* Stat 1 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: 'easeOut' }
                }
              }}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div className="flex items-center gap-1 text-accent-gold text-4xl font-display tracking-tight">
                <Star size={24} className="fill-current text-accent-gold animate-pulse" />
                <span>3.8 ★</span>
              </div>
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                130+ Google Reviews (And We Read Them All!)
              </span>
            </motion.div>

            {/* Stat 2 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: 'easeOut' }
                }
              }}
              className="flex flex-col items-center justify-center gap-1 border-y md:border-y-0 md:border-x border-white/10 py-6 md:py-0"
            >
              <div className="text-accent-gold text-4xl font-display tracking-tight flex items-center gap-1.5">
                <Zap size={24} className="text-accent-cool" />
                <span>Rs. 1–1000</span>
              </div>
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                Affordable Lahori Street Pricing • Peak Flavor Value
              </span>
            </motion.div>

            {/* Stat 3 */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: 'easeOut' }
                }
              }}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div className="text-accent-gold text-4xl font-display tracking-tight flex items-center gap-1.5 justify-center">
                <Flame size={24} className="text-accent-fire" />
                <span>CLOSES 2 AM</span>
              </div>
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                Dine-In, Takeaway & Delivery • Open Everyday
              </span>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* SECTION 3: THE SIGNATURE SAUCE DUALITY (Dynamite vs. Dragon) */}
      <section id="sauce-duality-section" className="py-24 relative overflow-hidden bg-bg-primary">
        
        {/* Background glow lines */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-display text-4xl sm:text-5xl text-text-primary tracking-wide mb-4 flex flex-col sm:flex-row items-center justify-center gap-x-3">
              <Text3D text="CHOOSE YOUR" className="text-text-primary" delay={0.1} as="span" />
              <Text3D text="SAUCE DESTINY" className="text-accent-gold" delay={0.3} as="span" />
            </h2>
            <p className="text-sm sm:text-base text-text-muted">
              We don’t do bland. Our fries are piled high with two signature rival sauces cooked fresh in-house daily. Which side are you on?
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
            {/* CARD 1: DYNAMITE BEAST */}
            <SauceCard className="glass-panel rounded-2xl overflow-hidden border border-accent-gold/20 flex flex-col hover:shadow-[0_0_30px_rgba(255,199,44,0.15)] transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800" 
                  alt="Dynamite Loaded Fries" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={256}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-bg-surface/40 to-transparent" />
                <span className="absolute top-4 left-4 bg-accent-gold text-bg-primary font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  💥 POPULAR CHOICE
                </span>
                <span className="absolute bottom-4 right-4 bg-black/80 font-mono text-xs text-accent-gold px-3 py-1 rounded border border-white/10">
                  SPICINESS: 2/3
                </span>
              </div>
              <div className="p-8 flex flex-col flex-grow gap-4">
                <h3 className="font-display text-3xl text-accent-gold tracking-wide">
                  THE DYNAMITE BEAST
                </h3>
                <p className="text-sm text-text-muted leading-relaxed flex-grow">
                  Creamy, sweet, and finishes with a slow-burning sriracha-mayo kick. We pour this over double-fried crispy potato gold, shredded breaded chicken fillets, jalapeños, and fresh-cut green spring onions. It’s sweet, it’s spicy, and it’s absolute perfection.
                </p>
                <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center">
                  <span className="font-mono text-sm text-text-muted">Price: <span className="text-text-primary font-bold font-sans text-lg">Rs. 790</span></span>
                  <button 
                    onClick={() => handleNavClick('menu')}
                    className="flex items-center gap-1 text-xs text-accent-gold font-bold hover:underline"
                  >
                    SELECT ON MENU <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </SauceCard>

            {/* CARD 2: DRAGON FIRE */}
            <SauceCard className="glass-panel rounded-2xl overflow-hidden border border-accent-fire/20 flex flex-col hover:shadow-[0_0_30px_rgba(255,75,46,0.15)] transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800" 
                  alt="Dragon Fire Loaded Fries" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={600}
                  height={256}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-bg-surface/40 to-transparent" />
                <span className="absolute top-4 left-4 bg-accent-fire text-white font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Flame size={10} /> LAHORI HEAT WARNING
                </span>
                <span className="absolute bottom-4 right-4 bg-black/80 font-mono text-xs text-accent-fire px-3 py-1 rounded border border-white/10">
                  SPICINESS: 3/3
                </span>
              </div>
              <div className="p-8 flex flex-col flex-grow gap-4">
                <h3 className="font-display text-3xl text-accent-fire tracking-wide">
                  THE DRAGON FIRE
                </h3>
                <p className="text-sm text-text-muted leading-relaxed flex-grow">
                  Strictly for the brave. A fiery blend of habanero, dark honey glaze, and toasted garlic that hits immediately. Piled over crispy seasoned fries, tender chicken bites, sliced fresh red chilies, and melted liquid cheddar cheese to ease the burn. This is street food with an attitude.
                </p>
                <div className="border-t border-white/5 pt-4 mt-2 flex justify-between items-center">
                  <span className="font-mono text-sm text-text-muted">Price: <span className="text-text-primary font-bold font-sans text-lg">Rs. 840</span></span>
                  <button 
                    onClick={() => handleNavClick('menu')}
                    className="flex items-center gap-1 text-xs text-accent-fire font-bold hover:underline"
                  >
                    SELECT ON MENU <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </SauceCard>

          </div>
        </div>
      </section>

      {/* SECTION 4: WHY FIVE FRIES (Bespoke Highlight Grid) */}
      <section id="highlights-section" className="py-20 bg-bg-surface relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            
            {/* Text side */}
            <div className="lg:col-span-1 flex flex-col gap-6 text-left">
              <div className="h-10 w-10 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center text-accent-gold">
                <Compass size={18} />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-text-primary tracking-wide leading-none">
                THE SECRET <br />
                IS IN THE <span className="text-accent-gold">CRUNCH</span>
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                We believe street food should be cooked with respect. That’s why we refuse to buy frozen pre-cut bags or use cheap oils. Every single fry we serve at our outlets passes through our strict three-pillar promise.
              </p>
              <div>
                <button
                  onClick={() => handleNavClick('story')}
                  className="inline-flex items-center gap-1.5 text-xs text-accent-gold font-mono tracking-widest font-bold border-b border-accent-gold hover:text-white hover:border-white transition-colors pb-1 uppercase"
                >
                  READ OUR CHEEKY STORY <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Grid side */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <ScrollPop direction="scale" delay={0} tiltOnMobile={true}>
                <Tilt3D scaleOnHover={1.03} maxRotate={8}>
                  <div className="glass-panel p-8 rounded-2xl flex flex-col gap-4 border border-white/5 h-full hover:border-accent-gold/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-200 ease-out">
                    <div className="text-accent-gold text-2xl font-mono">01/</div>
                    <h3 className="font-display text-2xl text-text-primary tracking-wide">DOUBLE-FRIED RUSSETS</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      We hand-cut real Russet potatoes daily, soak them in salted water to remove starch, blanch them at low heat, and then flash-fry them at 375°F right before serving. Absolute crunch, zero mush.
                    </p>
                  </div>
                </Tilt3D>
              </ScrollPop>

              <ScrollPop direction="scale" delay={0.06} tiltOnMobile={true}>
                <Tilt3D scaleOnHover={1.03} maxRotate={8}>
                  <div className="glass-panel p-8 rounded-2xl flex flex-col gap-4 border border-white/5 h-full hover:border-accent-gold/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-200 ease-out">
                    <div className="text-accent-gold text-2xl font-mono">02/</div>
                    <h3 className="font-display text-2xl text-text-primary tracking-wide">NOT COLD CHICKEN</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Our chicken breast loaded portions are prepared fresh—tenderized, spiced in our house marinade, hand-breaded, and fried to crispy golden perfection. No microwave-reheated rubbery chicken here.
                    </p>
                  </div>
                </Tilt3D>
              </ScrollPop>

              <ScrollPop direction="scale" delay={0.12} tiltOnMobile={true}>
                <Tilt3D scaleOnHover={1.03} maxRotate={8}>
                  <div className="glass-panel p-8 rounded-2xl flex flex-col gap-4 border border-white/5 h-full hover:border-accent-gold/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-200 ease-out">
                    <div className="text-accent-gold text-2xl font-mono">03/</div>
                    <h3 className="font-display text-2xl text-text-primary tracking-wide">AUTHENTIC MASALA</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Our Masala Magic fries are seasoned with 12 traditional spices toasted and ground locally in Lahore. Tangy, punchy, aromatic, and deeply addictive.
                    </p>
                  </div>
                </Tilt3D>
              </ScrollPop>

              <ScrollPop direction="scale" delay={0.18} tiltOnMobile={true}>
                <Tilt3D scaleOnHover={1.03} maxRotate={8}>
                  <div className="glass-panel p-8 rounded-2xl flex flex-col gap-4 border border-white/5 h-full hover:border-accent-gold/20 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-200 ease-out">
                    <div className="text-accent-gold text-2xl font-mono">04/</div>
                    <h3 className="font-display text-2xl text-text-primary tracking-wide">MIDNIGHT CRUSH COOLDOWN</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Our counter-top drink dispensers display neon blue lagoon and zesty mint lemonades to soothe your mouth instantly from the fiery Dynamite and Dragon kicks.
                    </p>
                  </div>
                </Tilt3D>
              </ScrollPop>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: CUSTOMER TESTIMONIAL MARQUEE */}
      <section id="marquee-reviews-section" className="py-12 bg-bg-primary border-y border-white/5">
        <div className="text-center mb-6">
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent-gold uppercase">REAL FEEDBACK FROM REAL LAHORIS</span>
        </div>
        
        <Marquee direction="forward">
          {[
            "“Best loaded fries in Lahore hands down!” – Zainab Q.",
            "🔥 “Dragon Fire is seriously hot but so addictive!” – Hamza M.",
            "“Generous chicken portions and awesome value.” – Shahroz B.",
            "✨ “Midnight craving savior, open till 2 am.” – Bilal C.",
            "🍟 “The Masala Magic fries are insanely good snack.” – Ayesha K.",
            "🙌 “Humblest owners, great customer-first attitude.” – Bilal C."
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-accent-gold">🍟</span>
              <span className="text-sm font-semibold tracking-wide font-sans text-text-primary">{text}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* SECTION 6: THE NIGHT STOREFRONT GALLERY (Bento Grid) */}
      <section id="gallery-section" className="py-24 bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-4xl sm:text-5xl text-text-primary tracking-wide mb-4 flex flex-col sm:flex-row items-center justify-center gap-x-3">
              <Text3D text="THE NIGHT" className="text-text-primary" delay={0.1} as="span" />
              <Text3D text="STOREFRONT GLOW" className="text-accent-gold" delay={0.3} as="span" />
            </h2>
            <p className="text-sm text-text-muted">
              Step into our cozy storefront at DHA or Packages Mall. Look for the massive glowing yellow marquee sign and grab a seat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[220px]">
            
            {/* Item 1 - Big Landscape */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4 }}
              className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden border border-white/5 relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800" 
                alt="Cozy burger fry bar night scene" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={800}
                height={440}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 font-mono text-xs">
                <span className="text-accent-gold font-bold">LATE NIGHT VIBES</span>
                <p className="text-white text-sm font-sans font-bold mt-1">Our cosy street hangout in Civic Area, DHA</p>
              </div>
            </motion.div>

            {/* Item 2 - Food Close Up */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-2xl overflow-hidden border border-white/5 relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=500" 
                alt="Loaded golden classic fries close up" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={400}
                height={220}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
            </motion.div>

            {/* Item 3 - Neon sign */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-2xl overflow-hidden border border-white/5 relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=500" 
                alt="Bright marquee bar sign neon" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={400}
                height={220}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl text-accent-gold tracking-widest text-shadow animate-neon-pulse">OPEN</span>
              </div>
            </motion.div>

            {/* Item 4 - Dispenser drinks */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="md:col-span-2 rounded-2xl overflow-hidden border border-white/5 relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800" 
                alt="Glowing mocktails blue" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={800}
                height={220}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 font-mono text-xs">
                <span className="text-accent-cool font-bold">THE SIGNATURE REFRESHER</span>
                <p className="text-white text-xs font-sans mt-0.5">Our Blue Lagoon dispenser mocktails</p>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* SECTION 7: CALL TO ACTION FOOTER */}
      <section id="footer-cta-section" className="py-20 bg-bg-surface relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-accent-gold/5 opacity-40 pointer-events-none" />
        
        <div className="mx-auto max-w-4xl px-4 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display text-4xl sm:text-6xl text-text-primary tracking-wide">
            CRAVING THE <span className="text-accent-gold">CRUNCH?</span>
          </h2>
          
          <p className="text-sm sm:text-base text-text-muted max-w-xl leading-relaxed">
            Stop scrolling and start eating. Drop by our outlets in Lahore, give us a phone call for immediate takeaway, or hit us up on WhatsApp to order directly to your door!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4">
            <motion.a
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              href="tel:+923334264333"
              className="h-14 px-4 sm:px-8 rounded-xl bg-accent-gold text-bg-primary font-display text-base sm:text-lg md:text-xl tracking-wider font-bold shadow-[0_4px_25px_rgba(255,199,44,0.3)] hover:bg-[#FFD55A] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer overflow-hidden"
            >
              <span className="shrink-0">📞</span>
              <AnimatedButtonText text="CALL +92 333 4264333" />
            </motion.a>
            
            <motion.a
              initial="initial"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/923334264333"
              target="_blank"
              rel="noreferrer"
              className="h-14 px-4 sm:px-8 rounded-xl bg-[#25D366] text-white font-display text-base sm:text-lg md:text-xl tracking-wider font-bold shadow-[0_4px_25px_rgba(37,211,102,0.2)] hover:bg-[#20ba5a] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer overflow-hidden"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97-1.861-1.868-4.339-2.897-6.97-2.897-5.437 0-9.863 4.373-9.867 9.801-.001 1.983.518 3.921 1.503 5.642l-1.01 3.694 3.791-.989zM18.06 14.8c-.33-.165-1.937-.957-2.231-1.063-.294-.105-.508-.158-.722.165-.213.32-.824 1.056-1.01 1.27-.185.213-.37.24-.7.075-1.038-.506-1.748-.807-2.457-2.03-.186-.316.186-.293.532-.98.093-.186.046-.349-.024-.48-.07-.14-.508-1.21-.701-1.667-.186-.451-.373-.391-.508-.391-.13 0-.28 0-.43 0-.15 0-.391.056-.596.28-.204.224-.78.761-.78 1.854 0 1.093.79 2.152.901 2.302.111.15 1.554 2.373 3.766 3.328.526.227.936.363 1.256.465.528.168 1.01.144 1.391.088.425-.062 1.937-.792 2.211-1.55.275-.758.275-1.406.193-1.547-.08-.14-.294-.224-.624-.39z"/>
              </svg>
              <AnimatedButtonText text="ORDER ON WHATSAPP" />
            </motion.a>
          </div>
        </div>
      </section>

    </div>
  );
};
