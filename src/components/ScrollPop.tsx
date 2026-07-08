import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';

interface ScrollPopProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'scale' | 'left' | 'right';
  className?: string;
  amount?: number;
  tiltOnMobile?: boolean;
}

export const ScrollPop: React.FC<ScrollPopProps> = ({
  children,
  delay = 0,
  direction = 'scale',
  className = '',
  amount = 0.12,
  tiltOnMobile = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isOuterAnimating, setIsOuterAnimating] = useState(false);
  const [isInnerAnimating, setIsInnerAnimating] = useState(false);

  // Detect mobile screen size on client-side
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Set up useInView with high threshold (e.g., 0.85) to detect when "fully viewed"
  const isFullyViewed = useInView(ref, {
    once: false,
    amount: 0.85, // 85% in view counts as fully viewed
  });

  const getVariants = () => {
    switch (direction) {
      case 'up':
        return {
          hidden: { opacity: 0, y: 40, scale: 0.95 },
          visible: { opacity: 1, y: 0, scale: 1 },
        };
      case 'down':
        return {
          hidden: { opacity: 0, y: -40, scale: 0.95 },
          visible: { opacity: 1, y: 0, scale: 1 },
        };
      case 'left':
        return {
          hidden: { opacity: 0, x: -30, scale: 0.98 },
          visible: { opacity: 1, x: 0, scale: 1 },
        };
      case 'right':
        return {
          hidden: { opacity: 0, x: 30, scale: 0.98 },
          visible: { opacity: 1, x: 0, scale: 1 },
        };
      case 'scale':
      default:
        return {
          hidden: { opacity: 0, scale: 0.92, y: 15 },
          visible: { opacity: 1, scale: 1, y: 0 },
        };
    }
  };

  const isEmerged = isMobile && tiltOnMobile;

  // Buttery smooth, premium 3D hover and emerge animation with a dim white ambient shadow
  const emergeAnimation = isEmerged
    ? {
        y: [-12, -20, -12],
        rotateX: [6, 4, 6],
        rotateY: [-5, -2, -5],
        scale: 1.04,
        boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.16), 0 10px 25px -5px rgba(255, 255, 255, 0.08)",
      }
    : {
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        boxShadow: "0 0px 0px rgba(255, 255, 255, 0), 0 0px 0px rgba(255, 255, 255, 0)",
      };

  const emergeTransition = isEmerged
    ? {
        y: {
          repeat: Infinity,
          repeatType: "reverse" as const,
          duration: 3.0,
          ease: "easeInOut",
        },
        rotateX: {
          repeat: Infinity,
          repeatType: "reverse" as const,
          duration: 3.4,
          ease: "easeInOut",
        },
        rotateY: {
          repeat: Infinity,
          repeatType: "reverse" as const,
          duration: 3.8,
          ease: "easeInOut",
        },
        scale: {
          type: 'spring',
          stiffness: 100,
          damping: 15,
        },
        boxShadow: {
          duration: 0.5,
          ease: "easeOut",
        }
      }
    : {
        type: 'spring',
        stiffness: 140,
        damping: 20,
      };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount }}
      variants={getVariants()}
      onAnimationStart={() => setIsOuterAnimating(true)}
      onAnimationComplete={() => setIsOuterAnimating(false)}
      transition={{
        type: 'spring',
        stiffness: 110,
        damping: 18,
        mass: 0.6,
        delay: delay,
      }}
      className={className}
      style={{ 
        willChange: isOuterAnimating ? 'transform, opacity' : 'auto',
        perspective: 1000,
        transformStyle: 'preserve-3d'
      }}
    >
      <motion.div
        animate={emergeAnimation}
        transition={emergeTransition}
        onAnimationStart={() => setIsInnerAnimating(true)}
        onAnimationComplete={() => setIsInnerAnimating(false)}
        className="h-full w-full rounded-2xl"
        style={{ 
          willChange: isInnerAnimating ? 'transform, box-shadow' : 'auto',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};
