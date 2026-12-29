'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#f7f6f2] text-[#0f1a33] min-h-screen flex items-center justify-center p-6 font-sans">
        <main className="max-w-md w-full rounded-2xl border border-[#d5dbe6] bg-white p-8 space-y-5 shadow-sm">
          <h1 className="text-2xl font-bold">حدث خطأ غير متوقع</h1>
          <p className="text-sm text-[#3f4c67] leading-relaxed">
            تعذّر عرض هذه الصفحة مؤقتاً. يمكنك إعادة المحاولة أو العودة إلى الرئيسية.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="min-h-11 rounded-lg bg-[#1532c8] px-5 text-sm font-semibold text-white cursor-pointer"
            >
              إعادة المحاولة
            </button>
            <Link
              href="/ar"
              className="inline-flex items-center min-h-11 rounded-lg border border-[#b6c0d4] px-5 text-sm font-semibold text-[#0f1a33]"
            >
              العودة للرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
