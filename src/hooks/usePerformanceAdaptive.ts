/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export type PerformanceTier = 'high' | 'normal' | 'low';

export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface PerformanceProfile {
  hz: number;
  tier: PerformanceTier;
  springConfig: SpringConfig;
  disableHeavyEffects: boolean;
}

// Default standard profiles
const defaultProfiles: Record<PerformanceTier, PerformanceProfile> = {
  high: {
    hz: 120,
    tier: 'high',
    springConfig: { stiffness: 350, damping: 25, mass: 0.5 },
    disableHeavyEffects: false,
  },
  normal: {
    hz: 60,
    tier: 'normal',
    springConfig: { stiffness: 240, damping: 20, mass: 0.6 },
    disableHeavyEffects: false,
  },
  low: {
    hz: 30,
    tier: 'low',
    springConfig: { stiffness: 120, damping: 15, mass: 0.8 },
    disableHeavyEffects: true,
  },
};

export function usePerformanceAdaptive(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(defaultProfiles.normal);

  useEffect(() => {
    // Skip measuring on server-side rendering
    if (typeof window === 'undefined') return;

    let frameCount = 0;
    let startTime = performance.now();
    let animationFrameId: number;
    const timestamps: number[] = [];

    const measure = () => {
      const now = performance.now();
      timestamps.push(now);
      frameCount++;

      // Measure over 30 frames for a highly accurate and fast calculation
      if (frameCount < 30) {
        animationFrameId = requestAnimationFrame(measure);
      } else {
        // Calculate average frame duration
        const intervals: number[] = [];
        for (let i = 1; i < timestamps.length; i++) {
          intervals.push(timestamps[i] - timestamps[i - 1]);
        }

        const avgInterval = intervals.reduce((sum, val) => sum + val, 0) / intervals.length;
        
        // Calculate refresh rate (Hz / FPS)
        const detectedHz = Math.round(1000 / avgInterval);

        // Map refresh rate to the closest common hardware profiles
        let tier: PerformanceTier = 'normal';
        let customHz = detectedHz;
        let springConfig: SpringConfig = defaultProfiles.normal.springConfig;
        let disableHeavyEffects = false;

        if (detectedHz >= 85) {
          tier = 'high';
          // Snap to common refresh rates for displays
          if (detectedHz >= 200) customHz = 240;
          else if (detectedHz >= 135) customHz = 144;
          else if (detectedHz >= 110) customHz = 120;
          else customHz = 90;

          // High refresh rate screens support much snappier springs
          springConfig = {
            stiffness: customHz >= 144 ? 380 : 330,
            damping: customHz >= 144 ? 26 : 22,
            mass: 0.5,
          };
        } else if (detectedHz >= 45) {
          tier = 'normal';
          customHz = 60;
          springConfig = {
            stiffness: 240,
            damping: 18,
            mass: 0.6,
          };
        } else {
          tier = 'low';
          // Low-end or throttled device (e.g. mobile Low Power Mode capping at 30Hz)
          customHz = detectedHz < 20 ? 15 : 30;
          springConfig = {
            stiffness: 110,
            damping: 14,
            mass: 0.8,
          };
          disableHeavyEffects = true;
        }

        setProfile({
          hz: customHz,
          tier,
          springConfig,
          disableHeavyEffects,
        });

        // Debug/Log performance optimization in console
        console.log(
          `%c[Performance Optimizer]%c Detected native hardware refresh rate: ${detectedHz}Hz. Optimizing animations for ${customHz}Hz (${tier.toUpperCase()} profile).`,
          'color: #FFC72C; font-weight: bold;',
          'color: inherit;'
        );
      }
    };

    // Run the measurement loop
    animationFrameId = requestAnimationFrame(measure);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return profile;
}
