/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  direction?: 'forward' | 'reverse';
  speedClass?: string; // e.g. "animate-marquee" or a custom timing
  pauseOnHover?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  direction = 'forward',
  pauseOnHover = true,
}) => {
  const animationClass = direction === 'forward' ? 'animate-marquee' : 'animate-marquee-reverse';

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-white/5 bg-bg-surface/30 backdrop-blur-sm select-none">
      <div 
        className={`flex w-max min-w-full ${animationClass} ${
          pauseOnHover ? 'hover:[animation-play-state:paused]' : ''
        }`}
      >
        {/* Render twice to ensure seamless looping */}
        <div className="flex shrink-0 items-center gap-12 px-6">
          {children}
        </div>
        <div className="flex shrink-0 items-center gap-12 px-6" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};
