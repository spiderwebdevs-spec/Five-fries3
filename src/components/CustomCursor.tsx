/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; angle: number; velocity: number }[]>([]);

  const [isOuterAnimating, setIsOuterAnimating] = useState(false);
  const [isInnerAnimating, setIsInnerAnimating] = useState(false);

  // Position coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring animations for a smooth lag/trail effect
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const outerX = useSpring(mouseX, springConfig);
  const outerY = useSpring(mouseY, springConfig);

  const touchDevice = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    // Check if device is touch-only
    const touchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (touchDevice) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      // Generate 6 burst particles
      const newParticles = Array.from({ length: 6 }).map((_, i) => ({
        id: Math.random() + i,
        x: e.clientX,
        y: e.clientY,
        angle: (i * 60 * Math.PI) / 180,
        velocity: 3 + Math.random() * 3,
      }));
      setParticles((prev) => [...prev, ...newParticles].slice(-18));
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Track when hovering clickable elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Check if target is a button, link, input, interactive tab, or has cursor-pointer
      const isClickable =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.closest('[role="button"]') !== null ||
        target.classList.contains('cursor-pointer') ||
        window.getComputedStyle(target).cursor === 'pointer';

      setIsHovered(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (touchDevice || !isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Outer Glow Ring (with trailing physics) */}
      <motion.div
        onAnimationStart={() => setIsOuterAnimating(true)}
        onAnimationComplete={() => setIsOuterAnimating(false)}
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
          width: 20,
          height: 20,
          willChange: isOuterAnimating ? 'transform, opacity' : 'auto',
        }}
        animate={{
          borderColor: isHovered ? '#FF4B2E' : '#FFC72C',
          backgroundColor: isHovered ? 'rgba(255, 75, 46, 0.08)' : 'rgba(255, 199, 44, 0.05)',
          borderRadius: '50%',
          boxShadow: isHovered
            ? '0 0 16px rgba(255, 75, 46, 0.4), inset 0 0 6px rgba(255, 75, 46, 0.2)'
            : '0 0 8px rgba(255, 199, 44, 0.2)',
          borderStyle: 'solid',
          scale: isHovered ? [1.3, 1.45, 1.3] : 1,
        }}
        transition={{
          scale: isHovered ? { repeat: Infinity, duration: 1.5, ease: 'easeInOut' } : { type: 'spring', stiffness: springConfig.stiffness, damping: springConfig.damping },
          default: { type: 'spring', stiffness: springConfig.stiffness, damping: springConfig.damping }
        }}
        className="absolute rounded-full border-2 pointer-events-none"
      />

      {/* Inner Dot / Core (exactly on cursor) */}
      <motion.div
        onAnimationStart={() => setIsInnerAnimating(true)}
        onAnimationComplete={() => setIsInnerAnimating(false)}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: isInnerAnimating ? 'transform' : 'auto',
        }}
        animate={{
          scale: isClicking ? 0.6 : isHovered ? 1.2 : 1.0,
          backgroundColor: '#FFC72C',
          borderRadius: '50%',
          boxShadow: isHovered
            ? '0 0 14px rgba(255, 199, 44, 0.9)'
            : '0 0 10px rgba(255, 199, 44, 0.6)',
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 20,
        }}
        className="absolute w-2.5 h-2.5 pointer-events-none"
      />

      {/* Burst particle animations */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            x: p.x,
            y: p.y,
            scale: 1.2,
            opacity: 1,
          }}
          animate={{
            x: p.x + Math.cos(p.angle) * p.velocity * 12,
            y: p.y + Math.sin(p.angle) * p.velocity * 12,
            scale: 0.1,
            opacity: 0,
          }}
          transition={{
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="absolute w-1.5 h-1.5 rounded-full bg-accent-gold shadow-[0_0_8px_#FFC72C] pointer-events-none transform-gpu"
        />
      ))}
    </div>
  );
};
