'use client';

import { useParams } from 'next/navigation';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isLocale } from '@/lib/localization/locales';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { LinkButton } from '@/components/buttons/Button';
import { FortressCrestRule } from '@/components/brand/FortressMotif';

export default function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale && isLocale(params.locale) ? params.locale : 'ar';
  const dict = getDictionary(locale);

  return (
    <Container size="narrow" className="py-20 md:py-28">
      <div className="rounded-2xl border border-line bg-surface p-8 sm:p-12 shadow-sm space-y-6">
        <FortressCrestRule className="text-cyan-ink" />
        <p className="font-mono text-sm font-bold text-cyan-ink alq-tabular">
          {dict.notFound.code}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          {dict.notFound.title}
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-[50ch]">
          {dict.notFound.body}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <LinkButton href={localePath(locale, 'home')} variant="primary">
            {dict.common.backHome}
          </LinkButton>
          <LinkButton href={localePath(locale, 'programs')} variant="outline">
            {dict.common.explorePrograms}
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
