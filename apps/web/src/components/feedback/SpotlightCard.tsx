'use client';

import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** CSS color string for the radial glow (defaults to subtle Alqaser gold). */
  glowColor?: string;
}

let finePointerQuery: MediaQueryList | null = null;

function isHoverCapable(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  if (!finePointerQuery) {
    finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  }
  return finePointerQuery.matches;
}

/**
 * Adds a restrained cursor-following radial highlight on hover-capable devices.
 * Throttled via requestAnimationFrame and bypassed on touch/coarse pointers.
 */
export function SpotlightCard({
  children,
  className,
  glowColor = 'rgb(255 194 51 / 0.14)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const pendingCoordsRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isHoverCapable()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pendingCoordsRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const coords = pendingCoordsRef.current;
      const node = ref.current;
      if (coords && node) {
        node.style.setProperty('--alq-mx', `${coords.x}px`);
        node.style.setProperty('--alq-my', `${coords.y}px`);
      }
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ '--alq-spotlight-color': glowColor } as CSSProperties}
      className={cn('alq-spotlight-card', className)}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
