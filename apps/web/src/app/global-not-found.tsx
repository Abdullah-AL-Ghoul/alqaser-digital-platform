import './globals.css';
import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-canvas text-ink min-h-dvh flex items-center justify-center p-6">
        <main className="max-w-lg w-full rounded-2xl border border-line bg-surface p-8 sm:p-10 shadow-sm space-y-5">
          <p className="font-mono text-sm font-bold text-cyan-ink">404</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            تعذّر العثور على هذه الصفحة
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            ربما نُقل الرابط أو لم يعد متاحاً. يمكنك العودة إلى الصفحة الرئيسية.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/ar"
              className="inline-flex items-center min-h-11 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              العودة إلى الرئيسية
            </Link>
            <Link
              href="/en"
              hrefLang="en"
              lang="en"
              className="inline-flex items-center min-h-11 rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink hover:bg-stone"
            >
              English Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
