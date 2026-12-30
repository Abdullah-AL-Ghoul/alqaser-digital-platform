'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@alqaser/contracts';

/**
 * Hairline gold reading-progress indicator mounted inside the sticky header.
 * Uses requestAnimationFrame + transform scaleX for zero layout thrashing.
 */
export function ScrollProgressBar({ locale }: { locale: Locale }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(next);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden bg-transparent"
    >
      <div
        className="h-full w-full bg-linear-to-r from-navy via-gold to-gold-hover will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: locale === 'ar' ? 'right center' : 'left center',
        }}
      />
    </div>
  );
}
