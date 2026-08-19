'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 2.5, // Slower duration for smooth feeling
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easing curve
      lerp: 0.08, // Smoother interpolation
      wheelMultiplier: 1,
      smoothWheel: true,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Store instance globally for scroll control if needed
    (window as any).__lenisInstance = lenis;

    return () => {
      lenis.destroy();
      delete (window as any).__lenisInstance;
    };
  }, []);

  return <>{children}</>;
}