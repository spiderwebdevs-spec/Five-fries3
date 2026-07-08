/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, Flame, Users, Quote } from 'lucide-react';
import { Text3D } from '../components/Text3D';
import { ScrollPop } from '../components/ScrollPop';

export const OurStory: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="w-full min-h-screen bg-bg-primary text-text-primary py-16 px-4 relative overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-accent-gold/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-accent-fire/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Sparkles size={12} className="text-accent-gold" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              MEET THE FRY CHIEFS
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none uppercase flex flex-col sm:flex-row items-center justify-center gap-x-3">
            <Text3D text="WHO IS" className="text-text-primary" delay={0.1} as="span" />
            <Text3D text="FIVE FRIES?" className="text-accent-gold" delay={0.3} as="span" />
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            The story of a humble Lahori storefront with a huge marquee sign, an obsession with starch, and a deep love for our hungry midnight community.
          </p>
        </div>

        {/* Narrative Flow: Alternating Blocks */}
        <div className="flex flex-col gap-24">
          
          {/* Chapter 1 */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
          >
            <div className="md:col-span-7 flex flex-col gap-6">
              <span className="font-mono text-xs text-accent-gold font-bold tracking-widest uppercase">CHAPTER 01</span>
              <h2 className="font-display text-3xl sm:text-4xl text-text-primary tracking-wide leading-tight">
                IT ALL STARTED WITH A COLD FRAYED SERVING
              </h2>
              <div className="text-sm sm:text-base text-text-muted flex flex-col gap-4 leading-relaxed font-light">
                <p>
                  Let’s be honest. One night in early 2024, our founders were sitting on a plastic stool in Lahore at 1 AM, waiting for a plate of loaded fries they ordered. When it arrived, it was a tragedy.
                </p>
                <p>
                  The fries were soggy frozen factory cut-offs. The "loaded" part was just a cold drizzle of store-bought ketchup and standard mayonnaise with two sad, cold chicken bits. It felt like eating rubbery cardboard. 
                </p>
                <p>
                  Right there, under the Lahore streetlights, we decided: <span className="text-text-primary font-semibold">Lahoris deserve better.</span> We deserve fresh hand-cut gold, authentic spices ground with respect, and sauces that actually make your mouth sing.
                </p>
              </div>
            </div>
            
            <div className="md:col-span-5">
              <div className="glass-panel p-2 rounded-2xl border border-white/5 overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-300 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=600" 
                  alt="Raw hand cut potatoes frying" 
                  className="rounded-xl w-full h-80 object-cover"
                  loading="lazy"
                  decoding="async"
                  width={380}
                  height={320}
                />
              </div>
            </div>
          </motion.div>

          {/* Core Quote Panel */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 18,
              mass: 0.6,
            }}
            className="glass-panel p-8 sm:p-12 rounded-3xl border border-accent-gold/20 relative my-6 hover:shadow-[0_0_30px_rgba(255,199,44,0.05)] transition-all"
          >
            <Quote className="absolute top-6 left-6 text-accent-gold/10 w-24 h-24 pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-4 text-center max-w-3xl mx-auto">
              <p className="font-display text-2xl sm:text-3xl text-accent-gold tracking-wide italic leading-relaxed">
                "Veeray, money comes and goes, but the brotherhood and crunch of fresh, hand-cut potatoes are forever."
              </p>
              <div className="font-mono text-xs text-text-muted tracking-widest uppercase">
                — FIVE FRIES CHIEF OWNER &amp; HEAD OF FRYING
              </div>
            </div>
          </motion.div>

          {/* Chapter 2 */}
          <motion.div 
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
          >
            <div className="md:col-span-5 order-last md:order-first">
              <div className="glass-panel p-2 rounded-2xl border border-white/5 overflow-hidden -rotate-2 hover:rotate-0 transition-transform duration-300 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600" 
                  alt="Cozy Lahore cafe storefront night" 
                  className="rounded-xl w-full h-80 object-cover"
                  loading="lazy"
                  decoding="async"
                  width={380}
                  height={320}
                />
              </div>
            </div>
            
            <div className="md:col-span-7 flex flex-col gap-6">
              <span className="font-mono text-xs text-accent-gold font-bold tracking-widest uppercase">CHAPTER 02</span>
              <h2 className="font-display text-3xl sm:text-4xl text-text-primary tracking-wide leading-tight">
                THE DOUBLE-FRY SCIENCE &amp; THE LAHORE FLAGSHIP
              </h2>
              <div className="text-sm sm:text-base text-text-muted flex flex-col gap-4 leading-relaxed font-light">
                <p>
                  We spent three months researching starch content and moisture retention. We tested every single potato vendor in Punjab until we perfected our double-fry sequence. 
                </p>
                <p>
                  We set up shop in DHA, Lahore with a simple philosophy: near-black navy paint, high-contrast wood stalls, and a massive, glowing marquee "FIVE FRIES" sign that acts like a lighthouse for hungry late-night street food lovers.
                </p>
                <p>
                  We are not a massive soulless global corporate franchise. We are the local Lahore shop where the kitchen team waves at you through the glass, where the owner will chat with you about your day, and where we genuinely thank you for choosing to spend your hard-earned rupees with us.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Values Grid */}
          <div className="mt-12">
            <div className="text-center mb-12">
              <h3 className="font-display text-3xl text-text-primary tracking-wide">OUR THREE PILLARS</h3>
              <p className="text-xs font-mono text-accent-gold tracking-widest mt-1 uppercase">How We Stay Crispy</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <ScrollPop direction="up" delay={0}>
                <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-3 h-full">
                  <div className="h-10 w-10 bg-accent-gold/10 rounded-xl flex items-center justify-center text-accent-gold mb-2">
                    <ShieldCheck size={20} />
                  </div>
                  <h4 className="font-display text-xl text-text-primary tracking-wider">UNCOMPROMISING FRESHNESS</h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    We peel and cut Russets in our kitchen daily. No frozen industrial bags loaded with preservatives. Ever.
                  </p>
                </div>
              </ScrollPop>

              <ScrollPop direction="up" delay={0.06}>
                <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-3 h-full">
                  <div className="h-10 w-10 bg-accent-fire/10 rounded-xl flex items-center justify-center text-accent-fire mb-2">
                    <Flame size={20} />
                  </div>
                  <h4 className="font-display text-xl text-text-primary tracking-wider font-semibold">SAUCE INSANITY</h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    Our Dynamite and Dragon sauce recipes are trade secrets cooked right on our stoves. Absolute balance of sweetness, tang, and heat.
                  </p>
                </div>
              </ScrollPop>

              <ScrollPop direction="up" delay={0.12}>
                <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-3 h-full">
                  <div className="h-10 w-10 bg-accent-cool/10 rounded-xl flex items-center justify-center text-accent-cool mb-2">
                    <Users size={20} />
                  </div>
                  <h4 className="font-display text-xl text-text-primary tracking-wider">TRUE brotherhood</h4>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    Whether you dine on our standing stools or chat on WhatsApp, you are family. We listen, adapt, and serve with humbleness.
                  </p>
                </div>
              </ScrollPop>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
