/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Menu, X, Clock, MapPin, Sparkles } from 'lucide-react';
import { PageId } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [lahoreTime, setLahoreTime] = useState('');
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position to hide top banner on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep a running clock for Lahore (PKT, UTC+5)
  useEffect(() => {
    const updateTime = () => {
      // Calculate Lahore time based on UTC
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      // Lahore is UTC+5
      const lahoreOffset = 5;
      const lTime = new Date(utc + 3600000 * lahoreOffset);

      // Format: HH:MM:SS AM/PM
      let hours = lTime.getHours();
      const minutes = lTime.getMinutes();
      const seconds = lTime.getSeconds();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      
      // Determine if currently open (daily open, closes 2 AM)
      // Open from 12:00 PM (noon) to 2:00 AM (next day)
      const isOpenStatus = (hours >= 12 || hours < 2);
      setIsOpenNow(isOpenStatus);

      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutesStr = minutes < 10 ? '0' + minutes : minutes;
      const secondsStr = seconds < 10 ? '0' + seconds : seconds;
      
      setLahoreTime(`${hours}:${minutesStr}:${secondsStr} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'menu', label: 'MENU' },
    { id: 'story', label: 'OUR STORY' },
    { id: 'locations', label: 'LOCATIONS' },
    { id: 'reviews', label: 'REVIEWS' },
    { id: 'contact', label: 'CONTACT' },
  ] as const;

  const handleNavClick = (id: PageId) => {
    setActivePage(id);
    window.location.hash = id;
    setIsOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 w-full border-b border-white/5 transition-all duration-300 ${isOpen ? 'bg-transparent' : 'bg-bg-primary/80 backdrop-blur-md'}`}>
      {/* Top Banner with Lahore Clock & Status */}
      <motion.div 
        initial={{ height: 34, opacity: 1 }}
        animate={{ 
          height: isScrolled ? 0 : 34, 
          opacity: isScrolled ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full bg-bg-surface px-3 sm:px-4 text-[10px] sm:text-xs font-mono text-text-muted flex justify-between items-center border-b border-white/5 overflow-hidden origin-top select-none"
      >
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="flex items-center gap-1 sm:gap-1.5 text-accent-gold">
            <MapPin size={11} className="text-accent-gold animate-bounce" />
            <span className="hidden md:inline">DHA &amp; Packages Mall, Lahore</span>
            <span className="md:hidden inline">Lahore</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Phone size={11} />
            +92 333 4264333
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 font-semibold">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Clock size={11} className="text-accent-cool" />
            <span className="hidden sm:inline">LHR TIME:</span>
            <span className="text-text-primary tabular-nums tracking-wider">{lahoreTime || '11:15 PM'}</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${isOpenNow ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            <span className={isOpenNow ? 'text-emerald-400 font-extrabold' : 'text-red-400 font-extrabold'}>
              {isOpenNow ? 'OPEN TILL 2 AM' : 'CLOSED'}
            </span>
          </div>
        </div>
      </motion.div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-50">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo with Marquee Light aesthetics */}
          <div 
            id="header-brand-logo"
            className="flex items-center gap-3 cursor-pointer group select-none active:bg-transparent [-webkit-tap-highlight-color:transparent]"
            onClick={() => handleNavClick('home')}
          >
            <Logo size={48} animateRotation={true} className="group-hover:scale-105 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-tight text-text-primary select-none flex items-center">
                <span>Five</span>
                <span className="text-accent-gold ml-1.5 group-hover:text-accent-fire transition-colors duration-200">Fries</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-0 lg:gap-1" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className="relative px-2 lg:px-4 py-2 text-[10px] lg:text-xs font-semibold uppercase tracking-wide lg:tracking-widest text-text-muted transition-colors duration-300 hover:text-text-primary focus:outline-none min-h-[44px] flex items-center whitespace-nowrap"
              >
                {activePage === item.id && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 rounded-md bg-white/5 border border-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${activePage === item.id ? 'text-accent-gold' : ''}`}>
                  {item.label}
                </span>
                {activePage === item.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-accent-gold shadow-[0_0_8px_#FFC72C]" />
                )}
              </button>
            ))}
          </nav>

          {/* Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <motion.a
              id="cta-call-order"
              href="tel:+923334264333"
              className="relative hidden lg:flex items-center gap-2.5 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-accent-gold bg-black/40 rounded-xl overflow-hidden border border-accent-gold/50 shadow-[0_0_15px_rgba(255,199,44,0.15)] select-none focus:outline-none [-webkit-tap-highlight-color:transparent]"
              whileHover="hover"
              whileTap={{ scale: 0.96 }}
              animate={{
                boxShadow: [
                  '0 0 12px rgba(255, 199, 44, 0.15)',
                  '0 0 24px rgba(255, 199, 44, 0.4)',
                  '0 0 12px rgba(255, 199, 44, 0.15)'
                ],
                borderColor: [
                  'rgba(255, 199, 44, 0.4)',
                  'rgba(255, 199, 44, 0.8)',
                  'rgba(255, 199, 44, 0.4)'
                ]
              }}
              variants={{
                hover: {
                  scale: 1.06,
                  backgroundColor: 'rgba(255, 199, 44, 1)',
                  color: '#000000',
                  borderColor: 'rgba(255, 199, 44, 1)',
                  boxShadow: '0 0 30px rgba(255, 199, 44, 0.85), inset 0 0 10px rgba(255, 255, 255, 0.4)'
                }
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut'
                },
                borderColor: {
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut'
                },
                default: {
                  type: 'spring',
                  stiffness: 350,
                  damping: 18
                }
              }}
            >
              {/* Sliding glass/shimmer sweep effect */}
              <motion.span
                className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-25 pointer-events-none left-0"
                initial={{ x: '-150%' }}
                animate={{ x: '350%' }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 3,
                  duration: 1.5,
                  ease: 'easeInOut',
                }}
              />
              <motion.span 
                variants={{
                  hover: { rotate: [0, -15, 15, -15, 15, 0] }
                }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex items-center justify-center relative z-10"
              >
                <Phone size={13} className="fill-current" />
              </motion.span>
              <span className="relative z-10 font-bold">ORDER ONLINE</span>
            </motion.a>
            
            {/* Mobile Menu Button - Interactive Crispy French Fry Toggle */}
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center md:hidden h-11 w-11 rounded-xl border border-accent-gold/20 bg-bg-surface text-text-primary hover:bg-white/5 transition-all focus:outline-none relative overflow-hidden select-none active:bg-transparent [-webkit-tap-highlight-color:transparent]"
              aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
            >
              <div className="flex flex-col items-center justify-center gap-[5px] w-7 h-7 relative">
                {/* Top Fry Line */}
                <motion.div
                  animate={isOpen ? { rotate: 45, y: 9, backgroundColor: '#FFC72C' } : { rotate: 0, y: 0, backgroundColor: '#FFC72C' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="w-7 h-[4px] rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                />

                {/* Middle Fry Line (Breaks in half!) */}
                <div className="w-7 h-[4px] relative flex justify-between">
                  <motion.div
                    animate={isOpen ? { x: -14, y: -2, rotate: -25, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="w-[13px] h-full bg-[#FFC72C] rounded-l-full shadow-[0_1px_2px_rgba(0,0,0,0.4)] origin-right"
                    style={{ clipPath: isOpen ? 'polygon(0 0, 100% 0, 80% 100%, 0 100%)' : 'none' }}
                  />
                  <motion.div
                    animate={isOpen ? { x: 14, y: 2, rotate: 25, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="w-[13px] h-full bg-[#FFC72C] rounded-r-full shadow-[0_1px_2px_rgba(0,0,0,0.4)] origin-left"
                    style={{ clipPath: isOpen ? 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' : 'none' }}
                  />
                  
                  {/* Crumbs bursting out when open */}
                  {isOpen && (
                    <>
                      <motion.div
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                        animate={{ x: -10, y: -6, opacity: [0, 1, 0], scale: [0, 1.2, 0] }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 w-1.5 h-1.5 bg-[#FFD55A] rounded-full pointer-events-none"
                      />
                      <motion.div
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                        animate={{ x: 11, y: -4, opacity: [0, 1, 0], scale: [0, 1, 0] }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 w-1.5 h-1.5 bg-[#FFD55A] rounded-full pointer-events-none"
                      />
                      <motion.div
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                        animate={{ x: -2, y: 8, opacity: [0, 1, 0], scale: [0, 0.8, 0] }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="absolute left-1/2 top-1/2 w-1 h-1 bg-[#FFD55A] rounded-full pointer-events-none"
                      />
                    </>
                  )}
                </div>

                {/* Bottom Fry Line */}
                <motion.div
                  animate={isOpen ? { rotate: -45, y: -9, backgroundColor: '#FFC72C' } : { rotate: 0, y: 0, backgroundColor: '#FFC72C' }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="w-7 h-[4px] rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                />
              </div>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-bg-primary/95 md:hidden"
            />
            
            {/* Content Drawer */}
            <motion.div
              id="mobile-menu-drawer"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-x-0 top-full z-50 bg-bg-surface border-b border-white/10 px-6 py-6 md:hidden flex flex-col gap-4 shadow-xl max-h-[calc(100vh-100px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    id={`mobile-nav-item-${item.id}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full py-3.5 text-left font-display text-2xl tracking-wide border-b border-white/5 transition-colors ${
                      activePage === item.id ? 'text-accent-gold pl-2 border-accent-gold/20' : 'text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              {/* Mobile CTA info */}
              <div className="mt-4 flex flex-col gap-3">
                <a
                  id="mobile-cta-phone"
                  href="tel:+923334264333"
                  className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-accent-gold py-3.5 px-4 text-center font-display text-base sm:text-lg tracking-wider text-bg-primary font-bold shadow-[0_4px_20px_rgba(255,199,44,0.2)] hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <Phone size={16} className="shrink-0 text-bg-primary" />
                  <span>CALL NOW: +92 333 4264333</span>
                </a>
                <a
                  id="mobile-cta-whatsapp"
                  href="https://wa.me/923334264333"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] py-3.5 px-4 text-center font-display text-base sm:text-lg tracking-wider text-white font-bold hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97-1.861-1.868-4.339-2.897-6.97-2.897-5.437 0-9.863 4.373-9.867 9.801-.001 1.983.518 3.921 1.503 5.642l-1.01 3.694 3.791-.989zM18.06 14.8c-.33-.165-1.937-.957-2.231-1.063-.294-.105-.508-.158-.722.165-.213.32-.824 1.056-1.01 1.27-.185.213-.37.24-.7.075-1.038-.506-1.748-.807-2.457-2.03-.186-.316.186-.293.532-.98.093-.186.046-.349-.024-.48-.07-.14-.508-1.21-.701-1.667-.186-.451-.373-.391-.508-.391-.13 0-.28 0-.43 0-.15 0-.391.056-.596.28-.204.224-.78.761-.78 1.854 0 1.093.79 2.152.901 2.302.111.15 1.554 2.373 3.766 3.328.526.227.936.363 1.256.465.528.168 1.01.144 1.391.088.425-.062 1.937-.792 2.211-1.55.275-.758.275-1.406.193-1.547-.08-.14-.294-.224-.624-.39z"/>
                  </svg>
                  <span>ORDER ON WHATSAPP</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
