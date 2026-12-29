'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils/cn';

/**
 * Progressive-enhancement scroll reveal.
 * Starts visibly readable (`data-reveal="visible"`) when JS is disabled or reduced-motion is on.
 * Updates data attribute directly via DOM/IntersectionObserver to avoid cascading React re-renders.
 */
export function MotionReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.reveal = 'visible';
      return;
    }

    const rect = el.getBoundingClientRect();
    // Reveal immediately if already inside or above the viewport (prevents stuck hidden elements on jump-scroll).
    if (rect.top < window.innerHeight * 0.95) {
      el.dataset.reveal = 'visible';
      return;
    }

    el.dataset.reveal = 'hidden';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            el.dataset.reveal = 'visible';
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px 80px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="visible" className={cn('alq-reveal', className)}>
      {children}
    </div>
  );
}
