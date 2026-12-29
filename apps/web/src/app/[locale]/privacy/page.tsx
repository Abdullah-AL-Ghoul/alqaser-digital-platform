import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { LAST_SOURCE_CHECK, PRIVACY_SECTIONS } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';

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
    path: '/privacy',
    title: dict.privacy.metaTitle,
    description: dict.privacy.metaDescription,
    noIndex: true, // Draft policy should not be indexed as a final legal commitment
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.privacy, path: localePath(locale, 'privacy') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
        <Container size="narrow" className="space-y-6">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.privacy },
            ]}
          />
          <span className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
            {dict.privacy.draftStatusLabel}
          </span>
          <SectionHeading
            as="h1"
            eyebrow={dict.privacy.eyebrow}
            title={dict.privacy.heroHeadline}
          />
          <p className="text-sm text-ink-muted alq-tabular">
            {dict.privacy.lastReviewLabel}: {LAST_SOURCE_CHECK}
          </p>
        </Container>
      </Section>

      <Section surface="surface" spacing="default">
        <Container size="narrow" className="space-y-8">
          <div
            role="note"
            className="rounded-2xl border border-info-border bg-brand-soft p-5 sm:p-6 flex items-start gap-3 text-info-fg"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm leading-relaxed">
              <p className="font-bold">{dict.privacy.draftBannerTitle}</p>
              <p>{dict.privacy.draftBannerBody}</p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-ink">
              {locale === 'ar' ? 'طلبات الالتحاق عبر واتساب' : 'Applications via WhatsApp'}
            </h2>
            <p className="leading-relaxed text-ink-secondary">
              {locale === 'ar'
                ? 'عند إرسال النموذج يُفتح تطبيق واتساب برسالة تحتوي اسمك ورقم جوالك وما كتبته من تفاصيل. لا يخزن هذا الموقع طلبك. تصل الرسالة إلى فريق القصر فقط بعد أن تضغط «إرسال»، وتخضع أيضاً لسياسة خصوصية واتساب. لا تكتب معلومات حساسة. لطلب حذف رسالتك تواصل معنا على alqaserstu@gmail.com.'
                : 'Submitting the form opens WhatsApp with your name, phone number and the details you typed. This website does not store your request. The Alqaser team receives it only after you press Send, and WhatsApp’s privacy policy also applies. Do not include sensitive information. To ask for your message to be deleted, email alqaserstu@gmail.com.'}
            </p>
          </section>

          <div className="divide-y divide-line border-y border-line">
            {PRIVACY_SECTIONS.map((sec) => (
              <section key={sec.id} className="py-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-ink">
                    {pickText(sec.title, locale)}
                  </h2>
                  
                </div>
                <p className="text-base text-ink-secondary leading-relaxed">
                  {pickText(sec.body, locale)}
                </p>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
