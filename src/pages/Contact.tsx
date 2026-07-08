/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Send, CheckCircle, Mail, Sparkles, MessageSquare, ShieldAlert } from 'lucide-react';
import { ContactFormInput } from '../types';
import { Text3D } from '../components/Text3D';
import { ScrollPop } from '../components/ScrollPop';

export const Contact: React.FC = () => {
  const [formInput, setFormInput] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    subject: 'Order Query',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formInput.name || !formInput.email || !formInput.message) return;

    // Simulate sending, show success animation
    setSubmitted(true);
    setTimeout(() => {
      setFormInput({
        name: '',
        email: '',
        phone: '',
        subject: 'Order Query',
        message: ''
      });
      setSubmitted(false);
    }, 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormInput((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full min-h-screen bg-bg-primary text-text-primary py-12 px-4 relative">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-accent-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accent-fire/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Sparkles size={12} className="text-accent-gold" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              TALK TO THE TEAM DIRECTLY
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none uppercase flex flex-col sm:flex-row items-center justify-center gap-x-3">
            <Text3D text="CONNECT &" className="text-text-primary" delay={0.1} as="span" />
            <Text3D text="ORDER" className="text-accent-gold" delay={0.3} as="span" />
          </h1>
          <p className="text-sm text-text-muted">
            Have a party booking? Franchise request? Or did we forget to add extra garlic dip in your takeaway? Fill out this quick form or reach us immediately on WhatsApp!
          </p>
        </div>

        {/* Form and Quick Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Quick details (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <h3 className="font-display text-3xl text-text-primary tracking-wide">
              IMMEDIATE CONTACTS
            </h3>
            
            <p className="text-sm text-text-muted leading-relaxed">
              Skip the forms if you are hungry right now. Call our order desk directly or message us on WhatsApp for rapid bike dispatch.
            </p>

            {/* Direct Dial Block */}
            <ScrollPop direction="left" delay={0}>
              <a 
                href="tel:+923334264333" 
                className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-accent-gold/30 hover:shadow-[0_0_20px_rgba(255,199,44,0.05)] transition-all duration-300 group cursor-pointer"
              >
                <div className="h-12 w-12 rounded-xl bg-accent-gold/15 flex items-center justify-center text-accent-gold group-hover:bg-accent-gold group-hover:text-bg-primary transition-all">
                  <Phone size={22} className="group-hover:animate-bounce" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-text-muted tracking-widest uppercase">CLICK TO CALL PHONE DIAL</span>
                  <div className="font-display text-2xl text-text-primary group-hover:text-accent-gold transition-colors">+92 333 4264333</div>
                  <div className="text-[10px] text-accent-gold font-mono">⚡ Counter agent online till 2:00 AM PST</div>
                </div>
              </a>
            </ScrollPop>

            {/* Direct WhatsApp Block */}
            <ScrollPop direction="left" delay={0.06}>
              <a 
                href="https://wa.me/923334264333" 
                target="_blank" 
                rel="noreferrer"
                className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4 hover:border-[#25D366]/30 hover:shadow-[0_0_20px_rgba(37,211,102,0.05)] transition-all duration-300 group cursor-pointer"
              >
                <div className="h-12 w-12 rounded-xl bg-[#25D366]/15 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.156 0-5.723 2.57-5.723 5.73 0 1.29.428 2.48 1.157 3.45l-.759 2.78 2.841-.745a5.694 5.694 0 002.484.582c3.157 0 5.725-2.57 5.725-5.73 0-3.16-2.568-5.717-5.725-5.717zm3.1 8.12c-.144.4-.828.783-1.144.825-.286.037-.657.056-1.071-.077-.253-.082-.572-.218-.97-.39-1.696-.73-2.775-2.46-2.86-2.573-.083-.113-.676-.902-.676-1.72 0-.82.428-1.22.583-1.39.155-.17.34-.213.454-.213.113 0 .227.003.326.008.106.005.25.016.39.354.145.348.5.1.22.585.115-.22-.387-.075.642.146.54.17.892.426 1.05.7.158.272.158.498.079.657-.08.16-.316.255-.658.423z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-text-muted tracking-widest uppercase">SEND A WHATSAPP CHAT</span>
                  <div className="font-display text-2xl text-text-primary group-hover:text-[#25D366] transition-colors">WHATSAPP order desk</div>
                  <div className="text-[10px] text-[#25D366] font-mono">⚡ Pre-filled orders processed instantly</div>
                </div>
              </a>
            </ScrollPop>

            {/* Physical Location */}
            <ScrollPop direction="left" delay={0.12}>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-accent-cool/15 flex items-center justify-center text-accent-cool">
                  <MapPin size={22} />
                </div>
                <div className="text-left text-sm text-text-muted">
                  <span className="text-[9px] font-mono text-text-muted tracking-widest uppercase block mb-0.5">PHYSICAL STOREFRONTS</span>
                  DHA Lahore &amp; Packages Mall Outlets, Lahore, Pakistan.
                </div>
              </div>
            </ScrollPop>

          </div>

          {/* Column 2: Inquiry Form (Col span 7) */}
          <div className="lg:col-span-7">
            
            <ScrollPop direction="right" className="h-full">
              <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/5 bg-bg-surface flex flex-col justify-between h-full">
              
              {submitted ? (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }} 
                  animate={{ scale: 1, opacity: 1 }} 
                  className="flex flex-col items-center justify-center text-center py-20 gap-4"
                >
                  <div className="h-16 w-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                    <CheckCircle size={32} className="animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-display text-3xl text-emerald-400">MESSAGE SENT!</h4>
                    <p className="text-sm text-text-muted mt-2 max-w-sm mx-auto">
                      Veeray! We have received your inquiry. Our manager will look into this and send you an email or call you back shortly.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-3xl text-text-primary tracking-wide uppercase">
                      INQUIRY <span className="text-accent-gold">DESK</span>
                    </h3>
                    <p className="text-xs text-text-muted">Fields marked with * are mandatory.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Bilal Chaudhry"
                        value={formInput.name}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>
                    
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">Your Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. bilal@gmail.com"
                        value={formInput.email}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        placeholder="e.g. +92 300 1234567"
                        value={formInput.phone}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      />
                    </div>
                    
                    {/* Subject */}
                    <div>
                      <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">Subject *</label>
                      <select
                        name="subject"
                        required
                        value={formInput.subject}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-accent-gold"
                      >
                        <option value="Order Query">Order Query</option>
                        <option value="Franchising Enquiry">Franchising Enquiry</option>
                        <option value="Catering &amp; Parties">Catering &amp; Parties</option>
                        <option value="Complaints / Feedback">Complaints / Feedback</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1.5">Inquiry Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Enter details of your catering query, franchise ideas or feedback about our loaded fries. Be as detailed as you like..."
                      value={formInput.message}
                      onChange={handleInputChange}
                      className="w-full bg-bg-primary border border-white/10 focus:border-accent-gold rounded-xl px-4 py-3 text-xs focus:outline-none resize-none focus:ring-1 focus:ring-accent-gold"
                    />
                  </div>

                  {/* Send Button */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="h-13 w-full rounded-xl bg-accent-gold text-bg-primary font-display text-base sm:text-lg md:text-xl tracking-wider font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={15} className="shrink-0" />
                    SUBMIT INQUIRY
                  </motion.button>

                </form>
              )}

            </div>
            </ScrollPop>

          </div>

        </div>

      </div>
    </div>
  );
};
