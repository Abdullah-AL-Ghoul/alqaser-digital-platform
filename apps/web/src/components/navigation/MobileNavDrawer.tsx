'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { LinkButton } from '@/components/buttons/Button';
import { cn } from '@/lib/utils/cn';

export interface NavItem {
  label: string;
  href: string;
  matchExact?: boolean;
}

interface MobileNavDrawerProps {
  locale: Locale;
  items: NavItem[];
  joinHref: string;
  joinLabel: string;
  openLabel: string;
  closeLabel: string;
  drawerTitle: string;
  switchLabel: string;
  switchAria: string;
  portalNoteTitle: string;
  portalNoteBody: string;
}

export function MobileNavDrawer({
  locale,
  items,
  joinHref,
  joinLabel,
  openLabel,
  closeLabel,
  drawerTitle,
  switchLabel,
  switchAria,
  portalNoteTitle,
  portalNoteBody,
}: MobileNavDrawerProps) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname() || `/${locale}`;
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  // Drawer links already invoke setOpen(false) on click; avoid cascading setState in effects.
  const closeDrawer = React.useCallback(() => setOpen(false), []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={openLabel}
          className="alq-pressable lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line-strong bg-surface text-ink hover:bg-stone cursor-pointer"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-navy/55 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content
          dir={isRtl ? 'rtl' : 'ltr'}
          className={cn(
            'fixed inset-y-0 z-[70] w-[min(340px,88vw)] bg-surface border-line shadow-lg flex flex-col focus:outline-none',
            isRtl ? 'right-0 border-l' : 'left-0 border-r',
          )}
        >
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line">
            <Dialog.Title className="sr-only">{drawerTitle}</Dialog.Title>
            <BrandLogo locale={locale} size="sm" />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={closeLabel}
                className="alq-pressable inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line text-ink hover:bg-stone cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label={drawerTitle} className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="flex flex-col gap-1">
              {items.map((item) => {
                const active = item.matchExact
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors duration-150',
                        active
                          ? 'bg-brand-soft text-brand font-semibold'
                          : 'text-ink-secondary hover:bg-stone hover:text-ink',
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowIcon className="h-4 w-4 opacity-50" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-5 border-t border-line flex flex-col gap-3">
              <LinkButton
                href={joinHref}
                variant="primary"
                size="md"
                fullWidth
                onClick={closeDrawer}
              >
                {joinLabel}
              </LinkButton>
              <LanguageSwitcher
                locale={locale}
                label={switchLabel}
                ariaLabel={switchAria}
                className="w-full justify-center min-h-10"
              />
            </div>

            <div className="mt-6 rounded-xl border border-line bg-stone-warm p-4">
              <p className="text-xs font-semibold text-ink">{portalNoteTitle}</p>
              <p className="mt-1 text-xs text-ink-muted leading-relaxed">{portalNoteBody}</p>
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
