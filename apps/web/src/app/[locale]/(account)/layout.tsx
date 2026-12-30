import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { SkipLink } from '@/components/layout/SkipLink';
import { DemoModeBanner } from '@/components/platform/DemoModeBanner';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AccountLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const dict = getDictionary(rawLocale);

  return (
    <div className="min-h-dvh bg-canvas">
      <SkipLink label={dict.skipToContent} />
      <DemoModeBanner dict={dict} />
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <main id="main-content" tabIndex={-1} className="rounded-2xl border border-line bg-surface p-5 shadow-xs sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
