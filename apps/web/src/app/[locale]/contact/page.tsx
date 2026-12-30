import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  AtSign,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getVisibleContacts } from '@/content/registry';
import { pickText, type ContactChannelRecord } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { EmptyState } from '@/components/feedback/EmptyState';
import { CopyButton } from '@/components/feedback/CopyButton';
import { LinkButton } from '@/components/buttons/Button';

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
    path: '/contact',
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
  });
}

function ChannelIcon({ id }: { id: ContactChannelRecord['id'] }) {
  const cls = 'h-5 w-5 text-navy';
  switch (id) {
    case 'address':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'hours':
      return <Clock className={cls} aria-hidden="true" />;
    case 'email':
      return <Mail className={cls} aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className={cls} aria-hidden="true" />;
    case 'instagram':
      return <AtSign className={cls} aria-hidden="true" />;
  }
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const ar = locale === 'ar';
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const contacts = getVisibleContacts(previewUnapproved);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.contact, path: localePath(locale, 'contact') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
        <Container size="wide" className="space-y-6">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.contact },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={dict.contact.eyebrow}
            title={dict.contact.heroHeadline}
            description={dict.contact.heroSubtitle}
          />
        </Container>
      </Section>

      <Section surface="stone" spacing="default">
        <Container size="wide" className="space-y-8">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy border border-gold/30">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-ink-muted">
                  {dict.contact.contextCardTitle}
                </p>
                <p className="font-display text-xl font-bold text-ink mt-0.5">
                  {dict.contact.contextCardValue}
                </p>
              </div>
            </div>
          </div>

          {contacts.length === 0 ? (
            <EmptyState
              title={dict.contact.pendingTitle}
              description={dict.contact.pendingBody}
              action={
                <LinkButton href={localePath(locale, 'join')} variant="primary">
                  {dict.common.applyNow}
                </LinkButton>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {contacts.map((channel) => {
                const valueText = pickText(channel.value, locale);
                const isCopyable = channel.id === 'whatsapp' || channel.id === 'email';
                return (
                  <article
                    key={channel.id}
                    className="group rounded-2xl border border-line bg-surface p-6 space-y-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-soft border border-gold/30 transition-colors group-hover:bg-gold">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="flex items-center gap-2">
                        {isCopyable && (
                          <CopyButton
                            compact
                            value={valueText}
                            label={ar ? 'نسخ' : 'Copy'}
                            copiedLabel={ar ? 'تم النسخ' : 'Copied'}
                            toastTitle={
                              ar ? `تم نسخ ${pickText(channel.label, locale)}` : `${pickText(channel.label, locale)} copied`
                            }
                          />
                        )}
                        {channel.status !== 'approved' && (
                          <StatusBadge variant="warning" icon="clock">
                            {dict.reviewMode.badgePending}
                          </StatusBadge>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="text-xs font-semibold text-ink-muted">
                        {pickText(channel.label, locale)}
                      </h2>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.isExternal ? '_blank' : undefined}
                          rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1.5 font-medium text-base text-brand hover:underline underline-offset-4 break-all"
                        >
                          <span className={channel.isLtr ? 'alq-ltr alq-tabular' : undefined}>
                            {valueText}
                          </span>
                          {channel.isExternal && (
                            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                        </a>
                      ) : (
                        <p className="text-base font-medium text-ink leading-relaxed">
                          {valueText}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-lg font-bold text-ink">
                {dict.contact.mapNoteTitle}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {dict.contact.mapNoteBody}
              </p>
            </div>
            <LinkButton href={localePath(locale, 'join')} variant="outline" className="shrink-0">
              {dict.common.applyNow}
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
