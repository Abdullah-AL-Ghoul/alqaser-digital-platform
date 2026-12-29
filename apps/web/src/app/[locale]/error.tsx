'use client';

import { useParams } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isLocale } from '@/lib/localization/locales';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { Button, LinkButton } from '@/components/buttons/Button';

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale && isLocale(params.locale) ? params.locale : 'ar';
  const dict = getDictionary(locale);

  return (
    <Container size="narrow" className="py-20 md:py-28">
      <div className="rounded-2xl border border-danger-border bg-surface p-8 sm:p-12 shadow-sm space-y-6">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-danger-bg text-danger-fg border border-danger-border">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          {dict.errorPage.title}
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed">
          {dict.errorPage.body}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button variant="primary" onClick={() => reset()}>
            {dict.errorPage.retry}
          </Button>
          <LinkButton href={localePath(locale, 'home')} variant="outline">
            {dict.common.backHome}
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
