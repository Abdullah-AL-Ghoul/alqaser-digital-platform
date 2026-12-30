import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Handshake } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { LinkButton } from '@/components/buttons/Button';
import { FortressCrestRule } from '@/components/brand/FortressMotif';

export function FinalCtaSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: UiDictionary;
}) {
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <Section surface="surface" spacing="spacious">
      <Container size="default">
        <div className="rounded-3xl bg-navy dark-surface text-ink-inverse border border-navy-border p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-lg">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-navy-elevated via-gold to-navy-elevated"
          />
          <div className="max-w-2xl space-y-6">
            <FortressCrestRule className="text-gold" />
            <p className="text-xs font-semibold text-gold tracking-wide">
              {dict.home.finalCtaEyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold text-ink-inverse">
              {dict.home.finalCtaHeadline}
            </h2>
            <p className="text-base sm:text-lg text-ink-inverse-muted leading-relaxed">
              {dict.home.finalCtaBody}
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <LinkButton
                href={localePath(locale, 'join')}
                variant="inverse"
                size="lg"
                className="alq-shimmer group"
              >
                <span>{dict.home.finalCtaButton}</span>
                <ArrowIcon className="alq-btn-arrow h-4 w-4 shrink-0" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href={localePath(locale, 'contact')}
                variant="outline"
                size="lg"
                className="border-navy-border text-ink-inverse hover:bg-navy-elevated hover:border-gold/60"
              >
                {dict.home.finalCtaSecondary}
              </LinkButton>
            </div>

            <div className="pt-6 border-t border-navy-border/70">
              <Link
                href={localePath(locale, 'partners')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-inverse-muted transition-colors hover:text-gold"
              >
                <Handshake className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span className="underline underline-offset-4 decoration-white/25 group-hover:decoration-gold">
                  {locale === 'ar'
                    ? 'أمثّل مؤسسة وأريد دعم الطلبة'
                    : 'I represent an organization and want to support students'}
                </span>
                <ArrowIcon className="alq-btn-arrow h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
