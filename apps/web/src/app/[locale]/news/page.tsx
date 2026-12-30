import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AtSign, CalendarDays, MessageCircle, Newspaper } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { formatDate } from '@/lib/localization/formatters';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getVisibleContacts, getVisibleNews } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { EditorialPageHeader } from '@/components/layout/EditorialPageHeader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { LinkButton } from '@/components/buttons/Button';
import { StatusBadge } from '@/components/brand/StatusBadge';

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
    path: '/news',
    title: dict.news.metaTitle,
    description: dict.news.metaDescription,
  });
}

export default async function NewsPage({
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
  const posts = getVisibleNews(previewUnapproved);
  const socialChannels = getVisibleContacts(previewUnapproved).filter(
    (c) => (c.id === 'whatsapp' || c.id === 'instagram') && Boolean(c.href),
  );

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.news, path: localePath(locale, 'news') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <EditorialPageHeader
        locale={locale}
        ariaLabel={dict.common.breadcrumbAria}
        items={[
          { label: dict.nav.home, href: localePath(locale, 'home') },
          { label: dict.nav.news },
        ]}
        eyebrow={dict.news.eyebrow}
        title={dict.news.heroHeadline}
        description={dict.news.heroSubtitle}
      />

      <Section surface="stone" spacing="default">
        <Container size="wide">
          {posts.length === 0 ? (
            <EmptyState
              icon={<Newspaper className="h-7 w-7 text-gold-ink" aria-hidden="true" />}
              title={dict.news.emptyTitle}
              description={dict.news.emptyBody}
              action={
                <>
                  {socialChannels.map((ch) => (
                    <LinkButton
                      key={ch.id}
                      href={ch.href!}
                      external
                      variant={ch.id === 'whatsapp' ? 'primary' : 'outline'}
                    >
                      {ch.id === 'whatsapp' ? (
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AtSign className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {ch.id === 'whatsapp'
                          ? ar ? 'تابع عبر واتساب' : 'Follow via WhatsApp'
                          : ar ? 'تابع عبر إنستغرام' : 'Follow on Instagram'}
                      </span>
                    </LinkButton>
                  ))}
                  <LinkButton href={localePath(locale, 'programs')} variant="outline">
                    {dict.common.explorePrograms}
                  </LinkButton>
                </>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl border border-line bg-surface p-6 shadow-xs flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge variant="info">{post.category}</StatusBadge>
                      {post.publishedAt && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted alq-tabular">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{formatDate(post.publishedAt, locale)}</span>
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-bold text-ink">
                      <Link href={localePath(locale, 'news', post.slug)} className="hover:text-brand">
                        {pickText(post.title, locale)}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {pickText(post.excerpt, locale)}
                    </p>
                  </div>
                  <LinkButton
                    href={localePath(locale, 'news', post.slug)}
                    variant="link"
                    className="w-fit text-sm"
                  >
                    {dict.common.viewDetails}
                  </LinkButton>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
