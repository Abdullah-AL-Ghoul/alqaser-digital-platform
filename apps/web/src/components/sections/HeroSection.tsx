import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getAssetIfAllowed } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';

export function HeroSection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const ar = locale === 'ar';
  const ArrowIcon = ar ? ArrowUpLeft : ArrowUpRight;
  const heroAsset = getAssetIfAllowed('focus', previewUnapproved);

  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-[#101a4f] text-white">
      {heroAsset ? (
        <Image
          src={heroAsset.webpSrc}
          alt={pickText(heroAsset.alt, locale)}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          data-photo-asset={heroAsset.id}
          style={{ objectPosition: heroAsset.focalPoint ?? 'center center' }}
          className="-z-20 object-cover"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[#101a4f]" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,26,79,.96)_0%,rgba(16,26,79,.86)_48%,rgba(16,26,79,.48)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-[#101a4f]/90 via-transparent to-[#101a4f]/35"
      />

      <Container
        size="wide"
        className="relative flex min-h-[min(760px,max(620px,calc(100svh-76px)))] flex-col justify-center py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-4xl">
          <p className="alq-hero-stagger inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur-sm sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#ffc233] shadow-[0_0_18px_3px_rgb(255_194_51/0.45)]" />
            {dict.home.heroEyebrow}
          </p>

          <h1
            id="home-title"
            className="alq-hero-stagger alq-hero-stagger-delay-1 mt-7 max-w-[15ch] font-display text-[clamp(2.7rem,7vw,6.2rem)] font-extrabold leading-[1.12] tracking-tight text-white"
          >
            {dict.home.heroTitle}
          </h1>

          <p className="alq-hero-stagger alq-hero-stagger-delay-2 mt-5 font-display text-xl font-bold leading-relaxed text-[#ffc233] sm:text-2xl lg:text-3xl">
            {ar ? 'مقعدك وكهرباؤك وإنترنتك مجاناً' : 'A seat, electricity and internet — free for students'}
          </p>

          <p className="alq-hero-stagger alq-hero-stagger-delay-3 mt-4 max-w-[54ch] text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
            {dict.home.heroSubtitle}
          </p>

          <div className="alq-hero-stagger alq-hero-stagger-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={localePath(locale, 'join')}
              className="alq-pressable inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ffc233] px-7 py-3 font-display text-base font-bold text-[#101a4f] shadow-[0_12px_30px_rgba(0,0,0,.18)] transition-colors hover:bg-[#ffd36b] sm:px-8 sm:text-lg"
            >
              <span>{dict.home.heroPrimaryCta}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, 'programs')}
              className="alq-pressable inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 bg-white/5 px-7 py-3 font-display text-base font-semibold text-white transition-colors hover:border-white/70 hover:bg-white/12 sm:px-8 sm:text-lg"
            >
              {dict.home.heroSecondaryCta}
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 end-0 hidden select-none font-display text-[clamp(8rem,18vw,18rem)] font-black leading-none text-white/[0.035] lg:block">
          01
        </div>
      </Container>
    </section>
  );
}
