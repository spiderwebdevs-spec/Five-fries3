/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface LogoProps {
  size?: number;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 44, 
  className = ''
}) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const card = cardRef.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    // Tilt angle up to 15 degrees
    const rotateXValue = ((centerY - y) / centerY) * 15;
    const rotateYValue = ((x - centerX) / centerX) * 15;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: isHovered ? 1.08 : 1,
        transformPerspective: 1000
      }}
      whileTap={{ 
        scale: 0.95, 
        rotateX: rotateX * 0.5, 
        rotateY: rotateY * 0.5 
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 250, 
        damping: 15,
        mass: 0.8
      }}
      className={`relative inline-block select-none cursor-pointer ${className}`}
      style={{ 
        width: size, 
        height: size,
        transformStyle: 'preserve-3d'
      }}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <defs>
          {/* Real-looking Zigzag/Chevron Pattern */}
          <pattern id="chevron-zig" width="20" height="20" patternUnits="userSpaceOnUse">
            <path 
              d="M 0 10 L 5 5 L 10 10 L 15 5 L 20 10 L 15 15 L 10 10 L 5 15 Z" 
              fill="none" 
              stroke="#FFFFFF" 
              strokeWidth="2.5" 
              opacity="0.15" 
            />
          </pattern>
          {/* Drop shadow filter for elements */}
          <filter id="logo-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.6"/>
          </filter>
        </defs>

        {/* Outer Heavy Black Circle */}
        <circle cx="100" cy="100" r="95" fill="#141414" stroke="#000000" strokeWidth="6.5" />
        
        {/* Double White Border Line */}
        <circle cx="100" cy="100" r="91" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="100" cy="100" r="82" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.8" />

        {/* Concentric Chevron Pattern Area in the Center */}
        <circle cx="100" cy="100" r="74" fill="#0B0B0C" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="74" fill="url(#chevron-zig)" />

        {/* Inner Chevron border ring */}
        <circle cx="100" cy="100" r="62" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.4" />

        {/* THE FRIES (Inside/sticking out of the cone) */}
        <g filter="url(#logo-shadow)" style={{ transform: 'translateZ(10px)' }}>
          {/* Back Row of Fries */}
          {/* Fry 1 Left */}
          <g transform="translate(68, 38) rotate(-10)">
            <rect x="0" y="0" width="12" height="60" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="59" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
            <polygon points="2.5,0 6,-3 9.5,0" fill="#FFD54F" />
          </g>

          {/* Fry 2 Mid-Left */}
          <g transform="translate(82, 28) rotate(-4)">
            <rect x="0" y="0" width="12" height="70" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="69" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
            <polygon points="2.5,0 6,-3 9.5,0" fill="#FFD54F" />
          </g>

          {/* Fry 3 Center-Back */}
          <g transform="translate(96, 24) rotate(1)">
            <rect x="0" y="0" width="12" height="74" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="73" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
            <polygon points="2.5,0 6,-3 9.5,0" fill="#FFD54F" />
          </g>

          {/* Fry 4 Mid-Right */}
          <g transform="translate(110, 28) rotate(6)">
            <rect x="0" y="0" width="12" height="70" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="69" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
            <polygon points="2.5,0 6,-3 9.5,0" fill="#FFD54F" />
          </g>

          {/* Fry 5 Right */}
          <g transform="translate(124, 38) rotate(12)">
            <rect x="0" y="0" width="12" height="60" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="59" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
            <polygon points="2.5,0 6,-3 9.5,0" fill="#FFD54F" />
          </g>

          {/* Foreground Row of Fries */}
          {/* Fry 6 Foreground Left */}
          <g transform="translate(75, 45) rotate(-6)">
            <rect x="0" y="0" width="12" height="52" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="51" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
          </g>

          {/* Fry 7 Foreground Center */}
          <g transform="translate(89, 40) rotate(0)">
            <rect x="0" y="0" width="13" height="58" rx="2" fill="#D84315" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="8" height="57" fill="#FFC72C" />
            <polygon points="0,0 6.5,-6 13,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
          </g>

          {/* Fry 8 Foreground Right */}
          <g transform="translate(105, 43) rotate(5)">
            <rect x="0" y="0" width="12" height="54" rx="2" fill="#D84315" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="53" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
          </g>

          {/* Fry 9 Extra Front */}
          <g transform="translate(119, 48) rotate(11)">
            <rect x="0" y="0" width="12" height="48" rx="2" fill="#E29B00" stroke="#000000" strokeWidth="3" />
            <rect x="2.5" y="0.5" width="7" height="47" fill="#FFC72C" />
            <polygon points="0,0 6,-6 12,0" fill="#FFE57F" stroke="#000000" strokeWidth="3" />
          </g>
        </g>

        {/* CONE / PAPER PACKAGING */}
        <g filter="url(#logo-shadow)" style={{ transform: 'translateZ(18px)' }}>
          {/* Cone body (triangle pointing down) */}
          <path 
            d="M 58 84 L 100 185 L 142 84 Z" 
            fill="#FFC72C" 
            stroke="#000000" 
            strokeWidth="5" 
            strokeLinejoin="round"
          />

          {/* Left Yellow flap at opening */}
          <path 
            d="M 58 84 L 100 84 L 100 110 L 71 110 Z" 
            fill="#FFC72C" 
            stroke="#000000" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />

          {/* Right Dark Grey flap at opening */}
          <path 
            d="M 100 84 L 142 84 L 129 110 L 100 110 Z" 
            fill="#4B5563" 
            stroke="#000000" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />

          {/* Central Black Horizontal Accent Strip */}
          <polygon 
            points="73,115 127,115 118,136 82,136" 
            fill="#1A1A1B" 
            stroke="#000000" 
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* DIAGONAL BAMBOO SKEWER / STICK */}
        {/* Piercing right behind the text but in front of the cone */}
        <g filter="url(#logo-shadow)" style={{ transform: 'translateZ(24px)' }}>
          <path 
            d="M 34 146 L 166 100" 
            stroke="#000000" 
            strokeWidth="9" 
            strokeLinecap="round" 
          />
          <path 
            d="M 34 146 L 166 100" 
            stroke="#E5A93C" 
            strokeWidth="5.5" 
            strokeLinecap="round" 
          />
          {/* Skewer Highlight */}
          <path 
            d="M 36 145 L 164 101" 
            stroke="#FFE194" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />
        </g>

        {/* BRAND TEXT "FIVE" & "FRIES" */}
        {/* Drawn on top of everything, with massive black outlines for premium street-vibe pop */}
        <g style={{ transform: 'translateZ(32px)' }}>
          
          {/* FIVE Text */}
          <text 
            x="100" 
            y="126" 
            fontFamily='"Montserrat", "Impact", "Arial Black", sans-serif' 
            fontSize="25" 
            fontWeight="900" 
            fill="#FFC72C" 
            stroke="#000000" 
            strokeWidth="6" 
            paintOrder="stroke fill" 
            textAnchor="middle" 
            letterSpacing="1.5"
          >
            FIVE
          </text>
          
          {/* FRIES Text */}
          <text 
            x="100" 
            y="151" 
            fontFamily='"Montserrat", "Impact", "Arial Black", sans-serif' 
            fontSize="21" 
            fontWeight="900" 
            fill="#FFC72C" 
            stroke="#000000" 
            strokeWidth="5.5" 
            paintOrder="stroke fill" 
            textAnchor="middle" 
            letterSpacing="2"
          >
            FRIES
          </text>
        </g>
      </svg>
    </motion.div>
  );
};
