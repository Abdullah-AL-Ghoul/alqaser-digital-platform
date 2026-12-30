'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { localePath } from '@/lib/localization/routes';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Container } from '@/components/layout/Container';
import { LinkButton } from '@/components/buttons/Button';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { MobileNavDrawer, type NavItem } from '@/components/navigation/MobileNavDrawer';
import { ScrollProgressBar } from '@/components/feedback/ScrollProgressBar';
import { cn } from '@/lib/utils/cn';

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: UiDictionary;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: NavItem[] = [
    { label: dict.nav.home, href: localePath(locale, 'home'), matchExact: true },
    { label: dict.nav.about, href: localePath(locale, 'about') },
    { label: dict.nav.programs, href: localePath(locale, 'programs') },
    { label: dict.nav.news, href: localePath(locale, 'news') },
    { label: dict.nav.partners, href: localePath(locale, 'partners') },
    { label: dict.nav.gallery, href: localePath(locale, 'gallery') },
    { label: dict.nav.contact, href: localePath(locale, 'contact') },
  ];

  const joinHref = localePath(locale, 'join');

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-200',
        scrolled
          ? 'border-line-strong/80 bg-canvas/96 shadow-xs'
          : 'border-line bg-canvas/90',
      )}
    >
      <Container
        size="wide"
        className={cn(
          'flex items-center justify-between gap-4 transition-[height] duration-200',
          scrolled ? 'h-[62px] md:h-[66px]' : 'h-[68px] md:h-[76px]',
        )}
      >
        <Link
          href={localePath(locale, 'home')}
          className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandLogo locale={locale} size="md" />
        </Link>

        <nav aria-label={dict.nav.ariaLabel} className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active = item.matchExact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative px-3 py-2 rounded-lg text-[14px] font-medium transition-colors duration-150 whitespace-nowrap',
                  active
                    ? 'text-navy bg-gold-soft/90 font-semibold'
                    : 'text-ink-secondary hover:text-ink hover:bg-stone/70',
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.switchLanguage}
            ariaLabel={dict.nav.switchLanguageAria}
          />
          <LinkButton href={joinHref} variant="primary" size="sm" className="min-h-10 px-4">
            {dict.nav.joinCta}
          </LinkButton>
        </div>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <LanguageSwitcher
            locale={locale}
            label={locale === 'ar' ? 'EN' : 'AR'}
            ariaLabel={dict.nav.switchLanguageAria}
            className="px-2.5"
          />
          <MobileNavDrawer
            locale={locale}
            items={navItems}
            joinHref={joinHref}
            joinLabel={dict.nav.joinCta}
            openLabel={dict.nav.mobileMenuOpen}
            closeLabel={dict.nav.mobileMenuClose}
            drawerTitle={dict.nav.mobileDrawerTitle}
            switchLabel={dict.nav.switchLanguage}
            switchAria={dict.nav.switchLanguageAria}
            portalNoteTitle={dict.nav.portalNoteTitle}
            portalNoteBody={dict.nav.portalNoteBody}
          />
        </div>
      </Container>
      <ScrollProgressBar locale={locale} />
    </header>
  );
}
