'use client';

import { useRef, type CSSProperties, type ReactNode, type MouseEvent } from 'react';
import { cn } from '@/lib/utils/cn';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** CSS color string for the radial glow (defaults to subtle Alqaser gold). */
  glowColor?: string;
}

/**
 * Adds a restrained cursor-following radial highlight on hover-capable devices.
 * Content remains completely unaffected on touch devices and reduced-motion setups.
 */
export function SpotlightCard({
  children,
  className,
  glowColor = 'rgb(255 194 51 / 0.14)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--alq-mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--alq-my', `${event.clientY - rect.top}px`);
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
