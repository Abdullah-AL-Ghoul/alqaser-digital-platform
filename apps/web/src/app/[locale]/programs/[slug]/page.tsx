import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getAssetIfAllowed, getProgramBySlug } from '@/content/registry';
import { pickText, type AssetId } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { MediaFrame } from '@/components/feedback/MediaFrame';
import { LinkButton } from '@/components/buttons/Button';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : 'ar';
  const dict = getDictionary(locale);
  const program = getProgramBySlug(slug, isPreviewUnapprovedEnabled());
  if (!program) {
    return buildPageMetadata({
      locale,
      path: `/programs/${slug}`,
      title: dict.programs.detailNotFound,
      description: dict.programs.metaDescription,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    locale,
    path: `/programs/${program.slug}`,
    title: pickText(program.title, locale),
    description: pickText(program.summary, locale),
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const program = getProgramBySlug(slug, previewUnapproved);

  if (!program) {
    notFound();
  }

  const asset = program.imageId
    ? getAssetIfAllowed(program.imageId as AssetId, previewUnapproved)
    : null;
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const title = pickText(program.title, locale);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.programs, path: localePath(locale, 'programs') },
    { name: title, path: localePath(locale, 'programs', program.slug) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      <Section surface="canvas" spacing="compact" className="border-b border-line">
        <Container size="wide" className="space-y-6">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.programs, href: localePath(locale, 'programs') },
              { label: title },
            ]}
          />
          <div className="flex flex-wrap gap-2">
            <StatusBadge variant="cyan">{dict.programs.categoryDigitalEconomy}</StatusBadge>
            <StatusBadge
              variant={program.approvalStatus === 'approved' ? 'success' : 'warning'}
              icon={program.approvalStatus === 'approved' ? 'check' : 'clock'}
            >
              {program.approvalStatus === 'approved'
                ? dict.programs.statusPublished
                : dict.reviewMode.badgePending}
            </StatusBadge>
          </div>
          <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-bold text-ink max-w-3xl">
            {title}
          </h1>
          <p className="text-lg text-ink-secondary leading-relaxed max-w-3xl">
            {pickText(program.summary, locale)}
          </p>
        </Container>
      </Section>

      <Section surface="surface" spacing="default">
        <Container size="wide" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative syllabus column */}
          <div className="lg:col-span-8 space-y-10">
            <MediaFrame
              asset={asset}
              locale={locale}
              aspectClassName="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
              showPendingBadge={previewUnapproved}
              pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
              placeholderTitle={dict.common.placeholderFrameEyebrow}
              placeholderNote={dict.common.placeholderFrameNote}
            />

            <div className="space-y-4">
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[64ch]">
                {pickText(program.description, locale)}
              </p>
            </div>

            {program.objectives.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-line">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {dict.programs.detailObjectives}
                </h2>
                <ul className="space-y-3">
                  {program.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-ink-secondary">
                      <CheckCircle2 className="h-5 w-5 text-cyan-ink shrink-0 mt-1" aria-hidden="true" />
                      <span>{pickText(obj, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {program.skills.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-line">
                <h2 className="font-display text-2xl font-bold text-ink">
                  {dict.programs.detailSkills}
                </h2>
                <ul className="space-y-2.5 text-base text-ink-secondary">
                  {program.skills.map((skill, idx) => (
                    <li key={idx} className="rounded-xl border border-line bg-canvas px-4 py-3">
                      {pickText(skill, locale)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3 pt-6 border-t border-line">
              <h2 className="font-display text-2xl font-bold text-ink">
                {dict.programs.detailEligibility}
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                {pickText(program.eligibilityNote, locale)}
              </p>
            </div>

            <div className="pt-4">
              <LinkButton href={localePath(locale, 'programs')} variant="outline" size="sm">
                <BackArrow className="h-4 w-4" aria-hidden="true" />
                <span>{dict.common.backToPrograms}</span>
              </LinkButton>
            </div>
          </div>

          {/* Sticky Facts Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-line bg-canvas p-6 sm:p-7 space-y-6 shadow-xs">
            <h2 className="font-display text-lg font-bold text-ink">
              {dict.programs.detailFactsHeading}
            </h2>

            <dl className="divide-y divide-line text-sm">
              <div className="py-3.5 space-y-1">
                <dt className="text-xs font-semibold text-ink-muted">
                  {dict.programs.detailDuration}
                </dt>
                <dd className="text-ink flex items-start gap-1.5">
                  <Clock className="h-4 w-4 text-cyan-ink shrink-0 mt-1" aria-hidden="true" />
                  <span>{pickText(program.durationNote, locale)}</span>
                </dd>
              </div>
              <div className="py-3.5 space-y-1">
                <dt className="text-xs font-semibold text-ink-muted">
                  {dict.programs.detailAudience}
                </dt>
                <dd className="text-ink">{pickText(program.audience, locale)}</dd>
              </div>
              <div className="py-3.5 space-y-1">
                <dt className="text-xs font-semibold text-ink-muted">
                  {dict.programs.detailSchedule}
                </dt>
                <dd className="text-ink">{pickText(program.scheduleNote, locale)}</dd>
              </div>
              <div className="py-3.5 space-y-1">
                <dt className="text-xs font-semibold text-ink-muted">
                  {dict.programs.detailRegistration}
                </dt>
                <dd>
                  <StatusBadge
                    variant={program.registrationOpen ? 'success' : 'warning'}
                    icon={program.registrationOpen ? 'check' : 'clock'}
                  >
                    {program.registrationOpen
                      ? dict.programs.registrationOpen
                      : dict.programs.registrationClosed}
                  </StatusBadge>
                </dd>
              </div>
            </dl>

            <div className="rounded-xl border border-info-border bg-info-bg p-4 flex items-start gap-2.5 text-xs text-info-fg leading-relaxed">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{dict.programs.enrollmentRule}</p>
            </div>

            {program.registrationOpen ? (
              <LinkButton
                href={`${localePath(locale, 'join')}?type=student&program=${encodeURIComponent(program.slug)}`}
                variant="primary"
                fullWidth
              >
                {dict.common.applyForProgram}
              </LinkButton>
            ) : (
              <LinkButton href={localePath(locale, 'contact')} variant="outline" fullWidth>
                {dict.programs.contactAboutProgram}
              </LinkButton>
            )}
          </aside>
        </Container>
      </Section>
    </>
  );
}
