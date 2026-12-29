import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';

export function HeroSection({ locale, dict }: { locale: Locale; dict: UiDictionary; previewUnapproved: boolean }) {
  const ar = locale === 'ar';
  return (
    <section className="bg-[#101a4f] text-white">
      <div className="relative isolate">
        <Image src="/images/alqaser/focus.webp" alt={ar ? 'طلاب يعملون على حواسيبهم في القصر' : 'Students working at Alqaser'} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#101a4f] via-[#101a4f]/80 to-[#101a4f]/35" />
        <Container size="wide" className="flex min-h-[72vh] flex-col justify-end pb-14 pt-32">
          <span aria-hidden="true" className="alq-lamp mb-6 h-2 w-24 bg-[#ffc233] shadow-[0_0_48px_12px_rgb(255_194_51/0.45)]" />
          <h1 className="font-display max-w-[14ch] text-[clamp(3rem,9vw,7rem)] font-extrabold leading-[1.15]">{dict.home.heroTitle}</h1>
          <p className="mt-6 font-display text-2xl font-bold text-[#ffc233] sm:text-4xl">{ar ? 'مقعدك وكهرباؤك وإنترنتك مجاناً' : 'Your seat, power and internet are free'}</p>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/90 sm:text-xl">{dict.home.heroSubtitle}</p>
          <Link href={localePath(locale, 'join')} className="mt-8 hidden self-start rounded-full md:inline-block bg-[#ffc233] px-8 py-4 font-display text-lg font-bold text-[#101a4f]">{ar ? 'احجز مقعدك' : 'Request your seat'}</Link>
        </Container>
      </div>
    </section>
  );
}
