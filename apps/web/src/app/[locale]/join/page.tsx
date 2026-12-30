import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getVisiblePrograms } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ApplicationFormClient } from '@/features/applications/ApplicationFormClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : 'ar';
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: '/join',
    title: dict.join.metaTitle,
    description: dict.join.metaDescription,
  });
}

export default async function JoinPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string; program?: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const query = await searchParams;
  const initialType = query.type === 'partner' ? 'partner' : 'student';
  const availablePrograms = getVisiblePrograms(isPreviewUnapprovedEnabled()).map((p) => ({
    slug: p.slug,
    title: pickText(p.title, locale),
  }));
  const initialProgramSlug = availablePrograms.some((p) => p.slug === query.program)
    ? query.program
    : undefined;

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.joinCta, path: localePath(locale, 'join') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
        <Container size="wide" className="space-y-6">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.joinCta },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={dict.join.eyebrow}
            title={dict.join.heroHeadline}
            description={dict.join.heroSubtitle}
          />
        </Container>
      </Section>

      <Section surface="stone" spacing="default">
        <Container size="wide" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ApplicationFormClient
              locale={locale}
              dict={dict}
              initialType={initialType}
              initialProgramSlug={initialProgramSlug}
              availablePrograms={availablePrograms}
            />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-line bg-surface p-6 space-y-3 shadow-xs">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand border border-info-border">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-ink">{dict.join.ruleTitle}</h2>
              <p className="text-sm text-ink-secondary leading-relaxed">{dict.join.ruleBody}</p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 space-y-2 shadow-xs text-sm text-ink-secondary">
              <h3 className="font-display font-bold text-ink">{dict.nav.portalNoteTitle}</h3>
              <p className="leading-relaxed">{dict.nav.portalNoteBody}</p>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
