'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export type MotionDirection = 'up' | 'down' | 'start' | 'end';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  direction?: MotionDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Progressive-enhancement reveal for long-form sections and content cards.
 * Server output remains visible; IntersectionObserver only hides content that
 * starts below the fold, then reveals it once. Reduced-motion changes are
 * observed at runtime and immediately make the content visible.
 */
export function MotionReveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 460,
  distance = 16,
  rootMargin = '0px 0px 80px 0px',
  threshold = 0.02,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const safeDelay = Math.min(Math.max(delay, 0), 600);
  const safeDuration = Math.min(Math.max(duration, 180), 800);
  const safeDistance = Math.min(Math.max(distance, 0), 36);
  const safeThreshold = Math.min(Math.max(threshold, 0), 1);

  const motionStyle = {
    '--alq-reveal-delay': `${safeDelay}ms`,
    '--alq-reveal-duration': `${safeDuration}ms`,
    '--alq-reveal-distance': `${safeDistance}px`,
  } as CSSProperties;

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === 'undefined') return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      element.dataset.reveal = 'visible';
      observer?.disconnect();
    };

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) reveal();
    };

    preference.addEventListener('change', handlePreferenceChange);

    if (preference.matches || typeof IntersectionObserver === 'undefined') {
      reveal();
    } else {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        reveal();
      } else {
        element.dataset.reveal = 'hidden';
        observer = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) reveal();
          },
          { threshold: safeThreshold, rootMargin },
        );
        observer.observe(element);
      }
    }

    return () => {
      preference.removeEventListener('change', handlePreferenceChange);
      observer?.disconnect();
    };
  }, [rootMargin, safeThreshold]);

  return (
    <div
      ref={ref}
      data-reveal="visible"
      data-motion-direction={direction}
      className={cn('alq-reveal', className)}
      style={motionStyle}
    >
      {children}
    </div>
  );
}
