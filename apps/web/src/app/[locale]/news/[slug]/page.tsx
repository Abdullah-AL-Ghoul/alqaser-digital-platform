import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { formatDate } from '@/lib/localization/formatters';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getNewsBySlug } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildArticleJsonLd, buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { LinkButton } from '@/components/buttons/Button';
import { ShareArticleActions } from '@/features/news/ShareArticleActions';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : 'ar';
  const dict = getDictionary(locale);
  const post = getNewsBySlug(slug, isPreviewUnapprovedEnabled());
  if (!post) {
    return buildPageMetadata({
      locale,
      path: `/news/${slug}`,
      title: dict.notFound.metaTitle,
      description: dict.news.metaDescription,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    locale,
    path: `/news/${post.slug}`,
    title: pickText(post.title, locale),
    description: pickText(post.excerpt, locale),
    type: 'article',
    publishedTime: post.publishedAt ?? undefined,
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const post = getNewsBySlug(slug, isPreviewUnapprovedEnabled());

  if (!post) {
    notFound();
  }

  const title = pickText(post.title, locale);
  const path = localePath(locale, 'news', post.slug);
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.news, path: localePath(locale, 'news') },
    { name: title, path },
  ]);

  const articleSchema = post.publishedAt
    ? buildArticleJsonLd({
        locale,
        title,
        description: pickText(post.excerpt, locale),
        path,
        publishedAt: post.publishedAt,
      })
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
        />
      )}
      <Section surface="surface" spacing="default">
        <Container size="narrow" className="space-y-8">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.news, href: localePath(locale, 'news') },
              { label: title },
            ]}
          />
          <header className="space-y-4">
            {post.publishedAt && (
              <p className="inline-flex items-center gap-2 text-sm text-ink-muted alq-tabular">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>
                  {dict.news.publishedOn}: {formatDate(post.publishedAt, locale)}
                </span>
              </p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">{title}</h1>
            <p className="text-lg text-ink-secondary leading-relaxed">
              {pickText(post.excerpt, locale)}
            </p>
          </header>

          <div className="space-y-5 text-base sm:text-lg text-ink-secondary leading-relaxed border-t border-line pt-8">
            {post.body.map((paragraph, i) => (
              <p key={i}>{pickText(paragraph, locale)}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
            <ShareArticleActions
              copyLabel={dict.news.copyLink}
              copiedLabel={dict.news.linkCopied}
            />
            <LinkButton href={localePath(locale, 'news')} variant="outline" size="sm">
              <BackArrow className="h-4 w-4" aria-hidden="true" />
              <span>{dict.common.backToNews}</span>
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
