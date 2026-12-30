import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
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
    <section aria-labelledby="home-title" className="dark-surface relative isolate overflow-hidden bg-navy text-white">
      {heroAsset ? (
        <div className="alq-hero-parallax absolute inset-0 -z-20">
          <Image
            src={heroAsset.webpSrc}
            alt={pickText(heroAsset.alt, locale)}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            data-photo-asset={heroAsset.id}
            style={{ objectPosition: heroAsset.focalPoint ?? 'center center' }}
            className="object-cover"
          />
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-navy" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy/90 via-navy/55 to-navy/20 md:from-navy/90 md:via-navy/65 md:to-navy/10 md:ltr:bg-linear-to-l md:rtl:bg-linear-to-r"
      />

      <Container
        size="wide"
        className="relative flex min-h-[min(780px,max(620px,calc(100svh-76px)))] flex-col justify-center py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-4xl">
          <p className="alq-hero-stagger inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/95 backdrop-blur-sm sm:text-sm">
            <span aria-hidden="true" className="alq-pulse-dot h-2.5 w-2.5 rounded-full bg-gold" />
            {dict.home.heroEyebrow}
          </p>

          <h1
            id="home-title"
            className="alq-hero-stagger alq-hero-stagger-delay-1 mt-7 max-w-[15ch] font-display text-[clamp(2.7rem,7vw,6.2rem)] font-extrabold leading-[1.12] tracking-tight text-white"
          >
            {dict.home.heroTitle}
          </h1>

          <p className="alq-hero-stagger alq-hero-stagger-delay-2 mt-5 font-display text-xl font-bold leading-relaxed text-gold sm:text-2xl lg:text-3xl">
            {ar ? 'مقعدك وكهرباؤك وإنترنتك مجاناً' : 'A seat, electricity and internet — free for students'}
          </p>

          <p className="alq-hero-stagger alq-hero-stagger-delay-3 mt-4 max-w-[54ch] text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
            {dict.home.heroSubtitle}
          </p>

          <div className="alq-hero-stagger alq-hero-stagger-delay-4 mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href={localePath(locale, 'join')}
              className="alq-pressable alq-shimmer group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3 font-display text-base font-bold text-navy shadow-[0_14px_34px_rgba(0,0,0,.22)] transition-colors hover:bg-gold-hover sm:px-8 sm:text-lg"
            >
              <span>{dict.home.heroPrimaryCta}</span>
              <ArrowIcon className="alq-btn-arrow h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, 'programs')}
              className="alq-pressable inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 bg-white/8 px-7 py-3 font-display text-base font-semibold text-white backdrop-blur-xs transition-colors hover:border-white/75 hover:bg-white/15 sm:px-8 sm:text-lg"
            >
              {dict.home.heroSecondaryCta}
            </Link>
          </div>
        </div>

        <a
          href="#student-first"
          aria-label={ar ? 'انتقل إلى قسم الطالب أولاً' : 'Scroll to Student First section'}
          className="alq-scroll-hint absolute bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/80 backdrop-blur-xs transition-colors hover:border-gold hover:text-gold"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </a>
      </Container>
    </section>
  );
}
