import Link from 'next/link';
import { ExternalLink, MapPin } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisibleContacts } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { FortressDivider } from '@/components/brand/FortressMotif';
import { Container } from '@/components/layout/Container';
import { StatusBadge } from '@/components/brand/StatusBadge';

export function SiteFooter({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const year = new Date().getFullYear();
  const visibleContacts = getVisibleContacts(previewUnapproved);
  const copyrightText = dict.footer.copyright.replace('{year}', String(year));

  const links = [
    { label: dict.nav.home, href: localePath(locale, 'home') },
    { label: dict.nav.about, href: localePath(locale, 'about') },
    { label: dict.nav.programs, href: localePath(locale, 'programs') },
    { label: dict.nav.news, href: localePath(locale, 'news') },
    { label: dict.nav.partners, href: localePath(locale, 'partners') },
    { label: dict.nav.gallery, href: localePath(locale, 'gallery') },
    { label: dict.nav.contact, href: localePath(locale, 'contact') },
    { label: dict.nav.joinCta, href: localePath(locale, 'join') },
  ];

  return (
    <footer className="bg-navy text-ink-inverse dark-surface border-t border-navy-border">
      <Container size="wide" className="py-14 md:py-16">
        <FortressDivider tone="dark" className="mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo locale={locale} size="lg" tone="light" />
            <p className="text-sm text-ink-inverse-muted leading-relaxed max-w-md">
              {dict.brand.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-cyan-luminous font-medium">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{dict.brand.location}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-ink-inverse mb-4">
              {dict.footer.navHeading}
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-ink-inverse-muted">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-cyan-luminous transition-colors duration-150 underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div>
              <h2 className="font-display text-sm font-semibold text-ink-inverse mb-3">
                {dict.footer.infoHeading}
              </h2>
              {visibleContacts.length > 0 ? (
                <ul className="space-y-2.5 text-sm text-ink-inverse-muted">
                  {visibleContacts.map((channel) => (
                    <li key={channel.id} className="flex flex-col gap-0.5">
                      <span className="text-xs text-ink-inverse/70 flex items-center gap-2">
                        {pickText(channel.label, locale)}
                        {channel.status !== 'approved' && (
                          <StatusBadge variant="inverse" icon="clock" className="text-[10px] py-0.5 px-1.5">
                            {dict.reviewMode.badgePending}
                          </StatusBadge>
                        )}
                      </span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.isExternal ? '_blank' : undefined}
                          rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 text-ink-inverse hover:text-cyan-luminous transition-colors duration-150 w-fit"
                        >
                          <span className={channel.isLtr ? 'alq-ltr alq-tabular' : undefined}>
                            {pickText(channel.value, locale)}
                          </span>
                          {channel.isExternal && (
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </a>
                      ) : (
                        <span className="text-ink-inverse/90">{pickText(channel.value, locale)}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-ink-inverse-muted leading-relaxed">
                  {dict.footer.contactUnverifiedNote}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 border-t border-navy-border text-sm">
              <div>
                <h3 className="text-xs font-semibold text-ink-inverse/75 mb-1.5">
                  {dict.footer.languagesHeading}
                </h3>
                <div className="flex items-center gap-3 text-ink-inverse-muted">
                  <Link href="/ar" hrefLang="ar" lang="ar" className="hover:text-cyan-luminous">
                    {dict.footer.arabicLabel}
                  </Link>
                  <span aria-hidden="true" className="text-navy-border">|</span>
                  <Link href="/en" hrefLang="en" lang="en" className="hover:text-cyan-luminous">
                    {dict.footer.englishLabel}
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-ink-inverse/75 mb-1.5">
                  {dict.footer.legalHeading}
                </h3>
                <Link
                  href={localePath(locale, 'privacy')}
                  className="text-ink-inverse-muted hover:text-cyan-luminous underline-offset-4 hover:underline"
                >
                  {dict.footer.privacyDraftLink}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-ink-inverse-muted">
          <p>{copyrightText}</p>
          <p>{dict.footer.builtNote}</p>
        </div>
      </Container>
    </footer>
  );
}
