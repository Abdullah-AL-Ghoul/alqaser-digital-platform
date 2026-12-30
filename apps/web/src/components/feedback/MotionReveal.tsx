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

type RevealCallback = () => void;

const observerPool = new Map<string, IntersectionObserver>();
const observerCallbacks = new WeakMap<Element, RevealCallback>();
const reducedMotionListeners = new Set<RevealCallback>();
let reducedMotionQuery: MediaQueryList | null = null;

function subscribeReducedMotion(callback: RevealCallback): () => void {
  if (typeof window === 'undefined') return () => {};
  if (!reducedMotionQuery) {
    reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionQuery.addEventListener('change', (event) => {
      if (event.matches) {
        for (const fn of reducedMotionListeners) fn();
      }
    });
  }
  reducedMotionListeners.add(callback);
  return () => {
    reducedMotionListeners.delete(callback);
  };
}

function getSharedObserver(rootMargin: string, threshold: number): IntersectionObserver {
  const key = `${rootMargin}|${threshold}`;
  const existing = observerPool.get(key);
  if (existing) return existing;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const cb = observerCallbacks.get(entry.target);
        if (cb) {
          cb();
          observerCallbacks.delete(entry.target);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold, rootMargin },
  );
  observerPool.set(key, observer);
  return observer;
}

/**
 * Progressive-enhancement reveal for long-form sections and content cards.
 * Shares a single IntersectionObserver per configuration and a single
 * reduced-motion MediaQueryList listener across mounted instances.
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

    const reveal = () => {
      element.dataset.reveal = 'visible';
      observerCallbacks.delete(element);
    };

    const unsubscribeMotion = subscribeReducedMotion(reveal);
    const prefersReduced =
      reducedMotionQuery?.matches ??
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let observedBy: IntersectionObserver | null = null;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      reveal();
    } else {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        reveal();
      } else {
        element.dataset.reveal = 'hidden';
        observedBy = getSharedObserver(rootMargin, safeThreshold);
        observerCallbacks.set(element, reveal);
        observedBy.observe(element);
      }
    }

    return () => {
      unsubscribeMotion();
      if (observedBy) {
        observerCallbacks.delete(element);
        observedBy.unobserve(element);
      }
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
