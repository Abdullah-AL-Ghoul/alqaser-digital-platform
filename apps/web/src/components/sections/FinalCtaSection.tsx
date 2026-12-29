import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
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
        <div className="rounded-3xl bg-navy dark-surface text-ink-inverse border border-navy-border p-8 sm:p-12 md:p-16 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-cyan-luminous to-brand"
          />
          <div className="max-w-2xl space-y-6">
            <FortressCrestRule className="text-cyan-luminous" />
            <p className="text-xs font-semibold text-cyan-luminous tracking-wide">
              {dict.home.finalCtaEyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold text-ink-inverse">
              {dict.home.finalCtaHeadline}
            </h2>
            <p className="text-base sm:text-lg text-ink-inverse-muted leading-relaxed">
              {dict.home.finalCtaBody}
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <LinkButton href={localePath(locale, 'join')} variant="inverse" size="lg">
                <span>{dict.home.finalCtaButton}</span>
                <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href={localePath(locale, 'contact')}
                variant="outline"
                size="lg"
                className="border-navy-border text-ink-inverse hover:bg-navy-elevated hover:border-cyan-luminous/60"
              >
                {dict.home.finalCtaSecondary}
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
