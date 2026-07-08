/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';

interface Tilt3DProps {
  children: React.ReactNode;
  className?: string;
  maxRotate?: number; // max rotation degrees, default 12
  scaleOnHover?: number; // scale factor on hover, default 1.04
  perspective?: number; // transform perspective, default 1000
  translateZValue?: string; // translateZ for children pop-out, default 25px
}

export const Tilt3D: React.FC<Tilt3DProps> = ({
  children,
  className = '',
  maxRotate = 12,
  scaleOnHover = 1.04,
  perspective = 1000,
  translateZValue = '30px'
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTapHolding, setIsTapHolding] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const longPressTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Detect if device supports touch gestures or is a small mobile screen
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(
        window.innerWidth < 768 ||
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0)
      );
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // For laptop screen: make tilt extremely subtle, smooth and easy to read/interact
  const activeMaxRotate = isMobileDevice ? 0 : Math.min(maxRotate, 4);
  const activeScaleOnHover = isMobileDevice ? 1 : Math.min(scaleOnHover, 1.02);
  const activeTranslateZ = isMobileDevice ? '0px' : '12px';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isTapHolding || isMobileDevice) return;
    const card = cardRef.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    // Calculate subtle rotation
    const rotateXValue = ((centerY - y) / centerY) * activeMaxRotate;
    const rotateYValue = ((x - centerX) / centerX) * activeMaxRotate;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseEnter = () => {
    if (isMobileDevice) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isMobileDevice) return;
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isMobileDevice) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
    }
    
    longPressTimeoutRef.current = setTimeout(() => {
      setIsTapHolding(true);
      setShowRipple(true);
      
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        try {
          window.navigator.vibrate([40, 30, 40]);
        } catch (err) {
          // Ignore
        }
      }
      
      setTimeout(() => {
        setShowRipple(false);
      }, 800);
    }, 280);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || isMobileDevice) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 15) {
      if (longPressTimeoutRef.current) {
        clearTimeout(longPressTimeoutRef.current);
        longPressTimeoutRef.current = null;
      }
      setIsTapHolding(false);
    }
  };

  const handleTouchEnd = () => {
    if (isMobileDevice) return;
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
      longPressTimeoutRef.current = null;
    }
    setTimeout(() => {
      setIsTapHolding(false);
    }, 150);
    touchStartRef.current = null;
  };

  const handleTouchCancel = () => {
    if (isMobileDevice) return;
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
      longPressTimeoutRef.current = null;
    }
    setIsTapHolding(false);
    touchStartRef.current = null;
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={isMobileDevice ? undefined : handleMouseMove}
      onMouseEnter={isMobileDevice ? undefined : handleMouseEnter}
      onMouseLeave={isMobileDevice ? undefined : handleMouseLeave}
      onTouchStart={isMobileDevice ? undefined : handleTouchStart}
      onTouchMove={isMobileDevice ? undefined : handleTouchMove}
      onTouchEnd={isMobileDevice ? undefined : handleTouchEnd}
      onTouchCancel={isMobileDevice ? undefined : handleTouchCancel}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: isTapHolding ? activeScaleOnHover * 1.04 : (isHovered ? activeScaleOnHover : 1),
        transformPerspective: perspective,
      }}
      whileTap={isMobileDevice ? { scale: 0.98 } : { 
        scale: isTapHolding ? activeScaleOnHover * 1.04 : activeScaleOnHover * 0.98, 
        rotateX: rotateX * 0.4, 
        rotateY: rotateY * 0.4,
        z: -5
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 320, 
        damping: 26
      }}
      className={`relative select-none ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        touchAction: 'pan-y', // standard vertical scroll allowed natively over the cards
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      {/* Tap-hold tactile glow border/shadow - only on desktop */}
      {!isMobileDevice && (
        <motion.div
          animate={{
            opacity: isTapHolding ? 1 : 0,
            scale: isTapHolding ? 1.01 : 0.98,
          }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 rounded-2xl pointer-events-none border-2 border-accent-gold/60 shadow-[0_0_35px_rgba(255,199,44,0.45)] z-20"
        />
      )}

      {/* Tap-hold Ripple Effect Overlay - only on desktop */}
      {!isMobileDevice && (
        <AnimatePresence>
          {showRipple && (
            <motion.div
              initial={{ opacity: 0.7, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-br from-accent-gold/25 via-accent-fire/15 to-transparent z-30 flex items-center justify-center overflow-hidden"
            >
              <div className="w-32 h-32 rounded-full border border-accent-gold/40 animate-ping absolute" />
              <div className="w-16 h-16 rounded-full bg-accent-gold/10 absolute animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Tactile micro-badge - only on desktop */}
      {!isMobileDevice && (
        <AnimatePresence>
          {isTapHolding && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.85, x: '-50%' }}
              animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
              exit={{ opacity: 0, y: -15, scale: 0.85, x: '-50%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="absolute top-4 left-1/2 z-40 bg-accent-gold text-bg-primary font-mono text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-[0_4px_15px_rgba(255,199,44,0.3)] flex items-center gap-1.5 border border-white/25 select-none pointer-events-none"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-fire animate-ping" />
              TACTILE HOLD ACTIVE
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* 3D Pop-out layer container */}
      <div 
        style={{ 
          transform: (isHovered || isTapHolding) ? `translateZ(${activeTranslateZ})` : 'translateZ(0px)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.18s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
        className="w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
};
