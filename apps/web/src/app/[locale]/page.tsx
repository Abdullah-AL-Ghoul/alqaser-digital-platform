import type { Metadata } from 'next';
import Link from 'next/link';
import { localePath } from '@/lib/localization/routes';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { StudentSection } from '@/components/sections/StudentSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { MetricsSection } from '@/components/sections/MetricsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProgramsPreviewSection } from '@/components/sections/ProgramsPreviewSection';
import { SpaceGallerySection } from '@/components/sections/SpaceGallerySection';
import { PartnersPreviewSection } from '@/components/sections/PartnersPreviewSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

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
    path: '',
    title: dict.home.metaTitle,
    description: dict.home.metaDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();

  return (
    <>
      <HeroSection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <StudentSection locale={locale} />
      <IntroSection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <MetricsSection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <ServicesSection locale={locale} dict={dict} />
      <ProgramsPreviewSection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <SpaceGallerySection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <PartnersPreviewSection locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
      <FaqSection locale={locale} />
      <FinalCtaSection locale={locale} dict={dict} />
      <p className="bg-canvas px-4 pb-12 text-center text-lg">
        <Link href={localePath(locale, 'partners')} className="font-bold underline">
          {locale === 'ar' ? 'أمثّل مؤسسة وأريد دعم الطلبة' : 'I represent an organization and want to support students'}
        </Link>
      </p>
    </>
  );
}
