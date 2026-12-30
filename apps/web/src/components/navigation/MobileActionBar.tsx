'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { localePath } from '@/lib/localization/routes';
import { cn } from '@/lib/utils/cn';

/**
 * Mobile-only sticky quick-action bar revealed after scrolling past the hero.
 * Gives students instant access to the application form and WhatsApp channel.
 */
export function MobileActionBar({
  locale,
  whatsappHref,
}: {
  locale: Locale;
  whatsappHref?: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const ar = locale === 'ar';
  const ArrowIcon = ar ? ArrowUpLeft : ArrowUpRight;

  // Hide on the join page itself to keep the form clean and unobstructed.
  const isJoinPage = pathname.endsWith('/join');

  useEffect(() => {
    if (isJoinPage || typeof window === 'undefined') {
      return;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 420);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isJoinPage]);

  if (isJoinPage) return null;

  return (
    <div
      aria-label={ar ? 'إجراءات سريعة' : 'Quick actions'}
      className={cn(
        'fixed inset-x-3 bottom-3 z-40 md:hidden transition-all duration-300 ease-out',
        scrolled
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-6 opacity-0 pointer-events-none',
      )}
    >
      <div className="flex items-center gap-2 rounded-2xl border border-navy-border/80 bg-navy/95 p-2 shadow-lg backdrop-blur-md">
        <Link
          href={localePath(locale, 'join')}
          className="alq-pressable flex-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gold px-4 font-display text-sm font-bold text-navy"
        >
          <span>{ar ? 'اطلب مقعدك' : 'Request a seat'}</span>
          <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ar ? 'تواصل عبر واتساب' : 'Message on WhatsApp'}
            className="alq-pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
