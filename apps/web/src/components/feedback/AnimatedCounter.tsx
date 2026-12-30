'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  /** Exact source string (e.g. "+1000", "100", "40+"). Always preserved verbatim. */
  rawValue: string;
  className?: string;
}

/**
 * Counts up the numeric portion of a metric string once when scrolled into view,
 * while strictly preserving the exact prefix, suffix, and original formatting.
 */
export function AnimatedCounter({ rawValue, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      return;
    }

    // Parse first integer (with optional commas) while keeping prefix/suffix intact
    const match = rawValue.match(/^([^0-9]*)([0-9][0-9,]*)([^0-9]*)$/);
    const prefix = match?.[1] ?? '';
    const numText = match?.[2] ?? '';
    const suffix = match?.[3] ?? '';
    if (!match || !numText) {
      return;
    }

    const hasComma = numText.includes(',');
    const target = Number.parseInt(numText.replace(/,/g, ''), 10);
    if (!Number.isFinite(target) || target <= 1) {
      return;
    }

    let animated = false;
    let rafId = 0;

    const startAnimation = () => {
      if (animated) return;
      animated = true;
      const duration = 950;
      const startTime = performance.now();

      const format = (val: number) =>
        hasComma ? val.toLocaleString('en-US') : String(val);

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const current = Math.round(eased * target);
        setDisplay(t >= 1 ? rawValue : `${prefix}${format(current)}${suffix}`);
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [rawValue]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{rawValue}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
