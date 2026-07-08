/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Sparkles, Flame, Zap, ArrowRight, Star, Compass, ArrowDown } from 'lucide-react';
import { PageId } from '../types';
import { Logo } from '../components/Logo';
import { Text3D } from '../components/Text3D';
import { usePerformanceAdaptive } from '../hooks/usePerformanceAdaptive';

interface LandingProps {
  setActivePage: (page: PageId) => void;
}

export const Landing: React.FC<LandingProps> = ({ setActivePage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
  const { disableHeavyEffects } = usePerformanceAdaptive();
  const shouldReduceMotion = useReducedMotion();

  // Track page scroll progress for parallax layers
  const { scrollY } = useScroll();

  // Parallax Transformed Outputs
  // Hero section floating images
  const yLeftHero = useTransform(scrollY, [0, 1000], [0, -260]);
  const yRightHero = useTransform(scrollY, [0, 1000], [0, -380]);
  const rLeftHero = useTransform(scrollY, [0, 1000], [-12, 12]);
  const rRightHero = useTransform(scrollY, [0, 1000], [12, -12]);

  // Section 2 Parallax Story Items
  const ySec2Image = useTransform(scrollY, [300, 1400], [180, -180]);
  const ySec2Text = useTransform(scrollY, [300, 1400], [80, -80]);

  // Section 3 Parallax Grid Cards (staggered depth)
  const yCard1 = useTransform(scrollY, [800, 2200], [140, -140]);
  const yCard2 = useTransform(scrollY, [800, 2200], [45, -45]);
  const yCard3 = useTransform(scrollY, [800, 2200], [250, -250]);

  // Generate gentle ambient sparkles rising up
  useEffect(() => {
    const count = shouldReduceMotion ? 0 : (disableHeavyEffects ? 6 : 24);
    const newSparkles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3.5 + 1.5,
      delay: Math.random() * 6
    }));
    setSparkles(newSparkles);
  }, [disableHeavyEffects, shouldReduceMotion]);

  // Track mouse movement for subtle ambient radial glow spotlight with high perf CSS variables
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableHeavyEffects || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleEnter = () => {
    setActivePage('home');
    window.location.hash = 'home';
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{ '--mouse-x': '50%', '--mouse-y': '50%' } as React.CSSProperties}
      className="relative w-full min-h-screen bg-[#000000] text-text-primary selection:bg-accent-gold selection:text-bg-primary overflow-x-hidden"
    >
      {/* 1. Dynamic Mouse-reactive Radial Spotlights */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000 opacity-50 z-0"
        style={disableHeavyEffects ? {
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 199, 44, 0.04), transparent 70%)'
        } : {
          background: `radial-gradient(circle 450px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 199, 44, 0.08), transparent 70%),
                       radial-gradient(circle 600px at 50% 50%, rgba(255, 75, 46, 0.04), transparent 85%)`
        }}
      />

      {/* 2. Floating Golden Ember Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {sparkles.map((sp) => (
          <motion.div
            key={sp.id}
            className="absolute rounded-full bg-accent-gold/30"
            style={{
              left: `${sp.x}%`,
              top: `${sp.y}%`,
              width: sp.size,
              height: sp.size,
              boxShadow: '0 0 10px rgba(255, 199, 44, 0.5)'
            }}
            animate={{
              y: [0, -150, 0],
              x: [0, Math.sin(sp.id) * 40, 0],
              opacity: [0.08, 0.75, 0.08],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 9 + sp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: sp.delay
            }}
          />
        ))}
      </div>

      {/* 3. Subtle background grid lines */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

      {/* ====================================
          SECTION 1: HERO VIEW (ENTRANCE)
          ==================================== */}
      <section className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 pt-10 pb-16 z-10">
        
        {/* Top logo/badge branding */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center gap-2.5 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md self-center"
        >
          <Logo size={18} animateRotation={true} />
          <span className="text-[9px] font-mono font-bold tracking-[0.3em] text-accent-gold uppercase">
            ESTABLISHED 2024 • LAHORE
          </span>
        </motion.div>

        {/* Hero Visual Area & Content Block */}
        <div className="my-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative py-12">
          
          {/* A. Left Floating Parallax Card (Desktop only) */}
          <div className="hidden lg:block lg:col-span-3">
            <motion.div
              style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: yLeftHero, rotate: rLeftHero }}
              className="glass-panel p-4 rounded-2xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] group relative overflow-hidden max-w-[220px] mx-auto select-none transform-gpu will-change-transform"
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-bg-surface">
                <img 
                  src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400" 
                  alt="Crispy Golden Fries"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width={220}
                  height={293}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-mono text-[9px] bg-accent-gold text-bg-primary font-bold px-1.5 py-0.5 rounded">
                  TRIPLE COOKED
                </span>
              </div>
              <h4 className="font-display text-base text-text-primary uppercase tracking-wide">SIGNATURE CRISP</h4>
              <p className="text-[10px] text-text-muted mt-0.5">Golden outside, cloud inside.</p>
            </motion.div>
          </div>

          {/* B. Center Main Headline Block */}
          <div className="lg:col-span-6 flex flex-col items-center text-center relative z-20">
            {/* Animated Background Logo Halo */}
            <div className="absolute -top-24 h-64 w-64 bg-accent-gold/15 rounded-full blur-[90px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/25 rounded-md mb-6"
            >
              <Sparkles size={11} className="text-accent-gold animate-spin" />
              <span className="text-[9px] font-mono font-bold tracking-wider text-accent-gold uppercase">
                LAHORE'S ORIGINAL CRUNCH SITE
              </span>
            </motion.div>

            <h1 className="font-display text-7xl sm:text-8xl md:text-9xl leading-none tracking-tight uppercase select-none flex flex-col items-center">
              <Text3D text="FIVE" className="text-text-primary" delay={0.2} as="span" />
              <Text3D text="FRIES" className="text-accent-gold mt-1 filter drop-shadow-[0_0_25px_rgba(255,199,44,0.3)]" delay={0.35} as="span" />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="text-sm sm:text-base text-text-muted max-w-md mt-6 leading-relaxed font-light px-4"
            >
              No frozen pre-cut bags. No shortcuts. Just pure organic potatoes, triple-washed, double-fried, and loaded with hand-crafted local gourmet spices.
            </motion.p>

            {/* Direct Portal CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, type: 'spring', damping: 12 }}
              className="mt-8 w-full max-w-sm flex flex-col sm:flex-row gap-3 justify-center px-4"
            >
              <motion.button
                id="enter-portal-button"
                onClick={handleEnter}
                whileHover={{ 
                  scale: 1.04,
                  boxShadow: '0 12px 35px rgba(255, 199, 44, 0.4)'
                }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 h-14 bg-accent-gold text-bg-primary font-display text-sm tracking-widest font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-[0_6px_25px_rgba(255,199,44,0.25)] cursor-pointer group relative overflow-hidden"
              >
                <span>ENTER PORTAL</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <button
                onClick={() => { setActivePage('menu'); window.location.hash = 'menu'; }}
                className="flex-1 h-14 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-colors text-text-primary cursor-pointer"
              >
                EXPLORE MENU
              </button>
            </motion.div>

            {/* Micro details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="mt-6 flex gap-4 text-[10px] font-mono text-text-muted"
            >
              <span>100% ORGANIC RUSSETS</span>
              <span>•</span>
              <span>DOUBLE-COOK SCIENCE</span>
            </motion.div>
          </div>

          {/* C. Right Floating Parallax Card (Desktop only) */}
          <div className="hidden lg:block lg:col-span-3">
            <motion.div
              style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: yRightHero, rotate: rRightHero }}
              className="glass-panel p-4 rounded-2xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] group relative overflow-hidden max-w-[220px] mx-auto select-none transform-gpu will-change-transform"
            >
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3 bg-bg-surface">
                <img 
                  src="https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=400" 
                  alt="Loaded Cheese Fries"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width={220}
                  height={293}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-mono text-[9px] bg-accent-cool text-bg-primary font-bold px-1.5 py-0.5 rounded">
                  DOUBLE CHEESE
                </span>
              </div>
              <h4 className="font-display text-base text-text-primary uppercase tracking-wide">LOADED CRAFT</h4>
              <p className="text-[10px] text-text-muted mt-0.5">Heavy sauces, rich spices.</p>
            </motion.div>
          </div>

        </div>

        {/* Scroll Indicator helper */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-[10px] font-mono text-text-muted select-none cursor-pointer"
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight - 50,
              behavior: 'smooth'
            });
          }}
        >
          <span>SCROLL TO DISCOVER SCIENCE</span>
          <ArrowDown size={11} className="text-accent-gold" />
        </motion.div>

      </section>

      {/* ====================================
          SECTION 2: STORY & THE CRUNCH CRAFT
          ==================================== */}
      <section className="relative py-24 sm:py-32 px-4 z-10 border-t border-white/5 bg-bg-surface/30">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Parallax Image Card */}
          <div className="lg:col-span-5 relative">
            {/* Ambient gold background aura */}
            <div className="absolute -inset-4 bg-accent-gold/5 rounded-3xl blur-2xl pointer-events-none" />
            
            <motion.div
              style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: ySec2Image }}
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group aspect-[4/5] bg-bg-primary transform-gpu will-change-transform"
            >
              <img 
                src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=700"
                alt="Fries Preparation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={400}
                height={500}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 pr-6">
                <span className="text-[10px] font-mono text-accent-gold font-bold uppercase tracking-widest block mb-1">CRAFT MANIFESTO</span>
                <h4 className="font-display text-2xl text-text-primary tracking-wide leading-none uppercase">THE TRIPLE-COOK CYCLE</h4>
                <p className="text-xs text-text-muted mt-2 leading-relaxed font-light">
                  Washed in freezing ice, blanched at low heat, then flashed at high heat for maximum blistering structure.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Text Narrative Content */}
          <motion.div 
            style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: ySec2Text }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col gap-6 text-left transform-gpu will-change-transform"
          >
            <div className="inline-flex items-center gap-1.5 self-start text-accent-cool bg-accent-cool/10 px-2.5 py-1 rounded-md border border-accent-cool/20">
              <Compass size={11} className="text-accent-cool animate-spin-slow" />
              <span className="text-[9px] font-mono font-bold tracking-wider uppercase">LOCAL DEVOTION</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-text-primary uppercase tracking-wide leading-none">
              <Text3D text="WE DON’T DO" className="text-text-primary" delay={0.1} as="span" /> <Text3D text="BAGS" className="text-accent-gold" delay={0.2} as="span" />.<br />
              <Text3D text="WE DO" className="text-text-primary" delay={0.3} as="span" /> <Text3D text="POTATOES" className="text-accent-gold" delay={0.4} as="span" />.
            </h2>

            <div className="text-sm sm:text-base text-text-muted font-light leading-relaxed flex flex-col gap-4">
              <p>
                Frozen, pre-cut French fries suffer from dry centers and bland taste. At <span className="font-display text-white tracking-wider">FIVE FRIES</span>, we purchase fresh organic Russet potatoes straight from local Punjab fields.
              </p>
              <p>
                Every single fry is hand-sorted, sliced to perfect thickness, washed three separate times to strip starch, blanched to lock creaminess, and twice-fried in premium fresh oil to achieve that signature crunch sound that reverberates with every bite.
              </p>
            </div>

            {/* Metric counters */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-2">
              <div>
                <span className="font-display text-3xl sm:text-4xl text-accent-gold tracking-tight block">03</span>
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mt-1 block">WASH CYCLES</span>
              </div>
              <div>
                <span className="font-display text-3xl sm:text-4xl text-accent-gold tracking-tight block">100%</span>
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mt-1 block">LOCAL RUSSETS</span>
              </div>
              <div>
                <span className="font-display text-3xl sm:text-4xl text-accent-gold tracking-tight block">ZERO</span>
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mt-1 block">FROZEN BAGS</span>
              </div>
            </div>

          </motion.div>

        </div>
      </section>

      {/* ====================================
          SECTION 3: THE PARALLAX GALLERY
          ==================================== */}
      <section className="relative py-24 sm:py-32 px-4 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Sparkles size={11} className="text-accent-gold" />
            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              THE PORTFOLIO OF STUFF
            </span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none uppercase">
            <Text3D text="CHOOSE YOUR" className="text-text-primary mr-3" delay={0.1} as="span" />
            <Text3D text="DEPTH" className="text-accent-gold" delay={0.3} as="span" />
          </h2>
          <p className="text-sm text-text-muted">
            Hover over and view the distinct, custom-loaded recipe styles crafted in our Lahore kitchen.
          </p>
        </div>

        {/* 3D Parallax Staggered Height Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start pt-12 pb-24">
          
          {/* Card 1: Classic */}
          <motion.div 
            style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: yCard1 }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.93, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 18,
              mass: 0.6,
              delay: 0.05,
            }}
            className="glass-panel p-5 rounded-2xl border border-white/5 shadow-2xl group flex flex-col gap-4 select-none relative overflow-hidden transform-gpu will-change-transform"
          >
            <div className="relative aspect-video sm:aspect-[4/5] rounded-xl overflow-hidden bg-bg-surface">
              <img 
                src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=500" 
                alt="Classic Fries" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={340}
                height={425}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 h-7 px-2.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono font-bold text-accent-gold flex items-center gap-1 border border-white/5">
                <Star size={10} className="fill-accent-gold text-accent-gold" />
                <span>POPULAR</span>
              </div>
            </div>
            <div>
              <span className="text-[9px] font-mono text-accent-gold uppercase tracking-wider block">CLASSIC RANGE</span>
              <h3 className="font-display text-2xl text-text-primary tracking-wide mt-1">SALTED GOLD DUST</h3>
              <p className="text-xs text-text-muted leading-relaxed mt-2 font-light">
                Simply finished with artisanal pink Himalayan salt dust and a pinch of hand-ground rosemary.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Loaded */}
          <motion.div 
            style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: yCard2 }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.93, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 18,
              mass: 0.6,
              delay: 0.12,
            }}
            className="glass-panel p-5 rounded-2xl border border-white/10 shadow-2xl group flex flex-col gap-4 select-none relative overflow-hidden bg-bg-surface/50 border-accent-gold/20 transform-gpu will-change-transform"
          >
            <div className="relative aspect-video sm:aspect-[4/5] rounded-xl overflow-hidden bg-bg-surface">
              <img 
                src="https://images.unsplash.com/photo-1630431686482-b9b23584740a?auto=format&fit=crop&q=80&w=500" 
                alt="Dragon Loaded Fries" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={340}
                height={425}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 h-7 px-2.5 rounded bg-accent-gold text-bg-primary text-[10px] font-mono font-black flex items-center gap-1">
                <Flame size={10} />
                <span>SPICY HOT</span>
              </div>
            </div>
            <div>
              <span className="text-[9px] font-mono text-accent-cool uppercase tracking-wider block">SIGNATURE RANGE</span>
              <h3 className="font-display text-2xl text-accent-gold tracking-wide mt-1">DRAGON FIRE LOADED</h3>
              <p className="text-xs text-text-muted leading-relaxed mt-2 font-light">
                Smothered in grilled diced chicken cubes, jalapeños, cheddar lava, and our house spicy dragon glaze.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Refreshers */}
          <motion.div 
            style={(disableHeavyEffects || shouldReduceMotion) ? {} : { y: yCard3 }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.93, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{
              type: 'spring',
              stiffness: 110,
              damping: 18,
              mass: 0.6,
              delay: 0.18,
            }}
            className="glass-panel p-5 rounded-2xl border border-white/5 shadow-2xl group flex flex-col gap-4 select-none relative overflow-hidden transform-gpu will-change-transform"
          >
            <div className="relative aspect-video sm:aspect-[4/5] rounded-xl overflow-hidden bg-bg-surface">
              <img 
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500" 
                alt="Blue Lagoon Mocktail" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={340}
                height={425}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute top-3 right-3 h-7 px-2.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-mono font-bold text-accent-cool flex items-center gap-1 border border-white/5">
                <Zap size={10} className="text-accent-cool" />
                <span>REFRESHING</span>
              </div>
            </div>
            <div>
              <span className="text-[9px] font-mono text-accent-cool uppercase tracking-wider block">DISPENSER MOCKTAILS</span>
              <h3 className="font-display text-2xl text-text-primary tracking-wide mt-1">BLUE LAGOON BLAST</h3>
              <p className="text-xs text-text-muted leading-relaxed mt-2 font-light">
                An icy carbonated elixir featuring notes of blue curaçao syrup, lime zest, and mint sprigs.
              </p>
            </div>
          </motion.div>

        </div>

      </section>

      {/* ====================================
          SECTION 4: PORTAL CALL-TO-ACTION (BOTTOM)
          ==================================== */}
      <section className="relative py-28 px-6 z-10 border-t border-white/5 bg-[#080808] overflow-hidden flex flex-col items-center justify-center text-center">
        
        {/* Dynamic Glowing Halo Backdrops */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-72 w-72 bg-accent-gold/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-1/3 h-72 w-72 bg-accent-fire/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-1 bg-accent-gold/10 px-2.5 py-1 rounded border border-accent-gold/20 mb-1">
            <Flame size={12} className="text-accent-gold animate-bounce" />
            <span className="text-[9px] font-mono tracking-wider font-extrabold text-accent-gold uppercase">READY TO DIG IN?</span>
          </div>

          <h2 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide uppercase leading-none">
            REDEFINE YOUR<br />
            <span className="text-accent-gold">CRUNCH CRITERIA</span>
          </h2>

          <p className="text-sm text-text-muted max-w-md mx-auto leading-relaxed font-light mt-1">
            Don't let your midnight cravings wait. Step inside our portal, view our complete visual menu, and place an instant order with our Lahore dispatch team!
          </p>

          <motion.div
            className="mt-6 w-full flex justify-center"
          >
            <motion.button
              onClick={handleEnter}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 15px 40px rgba(255, 199, 44, 0.5)'
              }}
              whileTap={{ scale: 0.95 }}
              className="w-full max-w-xs h-16 bg-accent-gold text-bg-primary font-display text-lg tracking-[0.15em] font-extrabold rounded-2xl flex items-center justify-center gap-3 shadow-[0_8px_30px_rgba(255,199,44,0.3)] cursor-pointer group relative overflow-hidden"
            >
              {/* Shining element */}
              <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 -translate-x-full group-hover:animate-shine" />
              
              <span>ENTER THE PORTAL</span>
              <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Quick legal or support disclaimer */}
          <p className="text-[9.5px] font-mono text-text-muted mt-4">
            * Standard home delivery rates apply. Fresh batches prepared on order.
          </p>
        </div>

      </section>

    </div>
  );
};
