/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Logo } from './components/Logo';

// Dynamic Lazy Imports for optimal initial bundle size and rapid loading speed
const Landing = lazy(() => import('./pages/Landing').then(module => ({ default: module.Landing })));
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Menu = lazy(() => import('./pages/Menu').then(module => ({ default: module.Menu })));
const OurStory = lazy(() => import('./pages/OurStory').then(module => ({ default: module.OurStory })));
const Locations = lazy(() => import('./pages/Locations').then(module => ({ default: module.Locations })));
const Reviews = lazy(() => import('./pages/Reviews').then(module => ({ default: module.Reviews })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));

// Fallback Loader Component
const PageLoader = () => (
  <div className="flex-grow flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
    <motion.div
      animate={{
        scale: [1, 1.05, 1],
        opacity: [0.6, 1, 0.6]
      }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="flex flex-col items-center"
    >
      <Logo size={48} animateRotation={true} className="mb-4" />
      <span className="font-mono text-[10px] tracking-[0.25em] text-accent-gold uppercase font-bold">
        PREPARING THE CRUNCH...
      </span>
    </motion.div>
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('landing');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [hasTrayItems, setHasTrayItems] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Monitor order tray items to adjust back-to-top button position on mobile
  useEffect(() => {
    const checkTray = () => {
      try {
        const saved = localStorage.getItem('crunch-tray');
        if (saved) {
          const parsed = JSON.parse(saved);
          const count = Object.values(parsed).reduce((sum: any, qty: any) => sum + qty, 0) as number;
          setHasTrayItems(count > 0);
        } else {
          setHasTrayItems(false);
        }
      } catch {
        setHasTrayItems(false);
      }
    };

    checkTray();

    const handleTrayUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      setHasTrayItems((customEvent.detail?.count || 0) > 0);
    };

    window.addEventListener('crunch-tray-updated', handleTrayUpdate);
    window.addEventListener('storage', checkTray);

    return () => {
      window.removeEventListener('crunch-tray-updated', handleTrayUpdate);
      window.removeEventListener('storage', checkTray);
    };
  }, [activePage]);

  // Track scroll position to show back to top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Synchronize hash changes with the activePage state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = ['landing', 'home', 'menu', 'story', 'locations', 'reviews', 'contact'];
      if (hash && validPages.includes(hash)) {
        setActivePage(hash);
      } else {
        // Default to landing page if no hash or invalid hash is provided
        setActivePage('landing');
      }
    };

    // Run once on load
    handleHashChange();

    // Listen for manual hash edits or back button actions
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Force scroll to top on page switches & reloads
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, [activePage]);

  // Page renderer helper
  const renderPage = () => {
    switch (activePage) {
      case 'landing':
        return <Landing setActivePage={setActivePage} />;
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'menu':
        return <Menu />;
      case 'story':
        return <OurStory />;
      case 'locations':
        return <Locations />;
      case 'reviews':
        return <Reviews />;
      case 'contact':
        return <Contact />;
      default:
        return <Landing setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col selection:bg-accent-gold selection:text-bg-primary relative">
      
      {/* Top Fixed Scroll Progress Indicator */}
      {activePage !== 'landing' && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-accent-gold z-[150] origin-left pointer-events-none"
          style={{ scaleX }}
        />
      )}

      {/* Premium Custom Theme Cursor */}
      <CustomCursor />

      {/* Shared Header Navigation */}
      {activePage !== 'landing' && (
        <Header activePage={activePage} setActivePage={setActivePage} />
      )}

      {/* Main Multi-page container with elegant delayed entrance in sync with transitions */}
      <main className="flex-grow flex flex-col overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ 
              duration: 0.5, 
              delay: activePage === 'landing' ? 0 : 0.35, // Delays entrance of new content until curtains are closed
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="w-full flex-grow flex flex-col"
          >
            <Suspense fallback={<PageLoader />}>
              {renderPage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Shared Footer Block */}
      {activePage !== 'landing' && (
        <Footer setActivePage={setActivePage} />
      )}

      {/* Sleek, Floating and Animated Back to Top Anchor Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={{ 
              scale: 1.12, 
              backgroundColor: '#FFC72C', 
              color: '#000000',
              borderColor: '#FFC72C',
              boxShadow: '0 0 20px rgba(255, 199, 44, 0.65)'
            }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            className={`fixed z-[140] h-11 w-11 rounded-full bg-bg-surface/75 border border-white/10 hover:border-accent-gold text-accent-gold backdrop-blur-md flex items-center justify-center cursor-pointer transition-all duration-500 ease-out shadow-[0_8px_30px_rgba(0,0,0,0.5)] ${
              activePage === 'menu' && hasTrayItems
                ? 'bottom-[76px] right-4 sm:bottom-[104px] sm:right-6'
                : 'bottom-8 right-8'
            }`}
            aria-label="Back to top"
          >
            <ArrowUp size={16} className="animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cinematic Double-Curtain Page Transition Overlay */}
      <AnimatePresence mode="wait">
        {activePage !== 'landing' && (
          <motion.div
            key={`transition-overlay-${activePage}`}
            className="fixed inset-0 z-[200] pointer-events-none"
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {/* Top Black Panel */}
            <motion.div 
              className="absolute top-0 left-0 right-0 h-1/2 bg-[#000000] border-b border-accent-gold/15 flex items-end justify-center"
              variants={{
                initial: { y: '-100%' },
                animate: { 
                  y: ['-100%', '0%', '0%', '-100%'],
                  transition: {
                    duration: 1.1,
                    times: [0, 0.35, 0.65, 1],
                    ease: [0.76, 0, 0.24, 1]
                  }
                }
              }}
            />

            {/* Bottom Black Panel */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#000000] border-t border-accent-gold/15"
              variants={{
                initial: { y: '100%' },
                animate: { 
                  y: ['100%', '0%', '0%', '100%'],
                  transition: {
                    duration: 1.1,
                    times: [0, 0.35, 0.65, 1],
                    ease: [0.76, 0, 0.24, 1]
                  }
                }
              }}
            />

            {/* Center Brand Logo & Text Overlay */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-[210]"
              variants={{
                initial: { opacity: 0, scale: 0.95 },
                animate: {
                  opacity: [0, 1, 1, 0],
                  scale: [0.95, 1, 1, 1.05],
                  transition: {
                    duration: 1.1,
                    times: [0.1, 0.35, 0.65, 0.9],
                    ease: 'easeInOut'
                  }
                }
              }}
            >
              <div className="flex flex-col items-center">
                <Logo size={56} animateRotation={true} className="mb-2" />
                <div className="font-display text-4xl sm:text-5xl text-text-primary tracking-[0.2em] uppercase font-black">
                  FIVE <span className="text-accent-gold">FRIES</span>
                </div>
                <div className="text-[10px] font-mono text-accent-cool tracking-[0.3em] uppercase mt-1">
                  LAHORE'S CRUNCH SITE
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
