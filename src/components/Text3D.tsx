/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface Text3DProps {
  text: string;
  className?: string;
  delay?: number; // Base delay for starting the stagger
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export const Text3D: React.FC<Text3DProps> = ({
  text,
  className = '',
  delay = 0,
  as: Component = 'span'
}) => {
  // Split text into words, then split words into characters to preserve spaces perfectly
  const words = text.split(' ');

  // Framer Motion variants for the parent container (to handle staggering)
  const containerVariants = {
    hidden: { 
      opacity: 0 
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: delay,
      }
    }
  };

  // 3D character rotation and lift-off spring variants
  const charVariants = {
    hidden: {
      opacity: 0,
      y: 35,
      rotateX: -70,
      rotateY: 10,
      z: -50,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      transition: {
        type: 'spring',
        stiffness: 140,
        damping: 18,
        mass: 0.8,
      }
    }
  };

  return (
    <Component 
      className={`inline-block select-none transform-gpu ${className}`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }} // Re-triggers on scroll-down and scroll-up
        className="inline-flex flex-wrap justify-center lg:justify-start"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {words.map((word, wordIdx) => (
          <span 
            key={`${word}-${wordIdx}`} 
            className="inline-flex whitespace-nowrap mr-[0.25em] last:mr-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {word.split('').map((char, charIdx) => (
              <motion.span
                key={`${char}-${charIdx}`}
                variants={charVariants}
                style={{ 
                  display: 'inline-block', 
                  transformOrigin: 'bottom center',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity'
                }}
                whileHover={{
                  scale: 1.2,
                  rotateY: 20,
                  rotateX: -10,
                  z: 30,
                  color: '#FFC72C',
                  textShadow: '0 8px 16px rgba(255, 199, 44, 0.35)',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 18,
                }}
                className="hover:cursor-pointer transition-colors duration-150"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Component>
  );
};
