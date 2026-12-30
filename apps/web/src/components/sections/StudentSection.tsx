import Image from 'next/image';
import Link from 'next/link';
import {
  Armchair,
  ArrowUpLeft,
  ArrowUpRight,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { getAssetIfAllowed } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/feedback/MotionReveal';
import { SpotlightCard } from '@/components/feedback/SpotlightCard';

type StudentCopy = {
  eyebrow: string;
  headline: string;
  body: string;
  photoCaption: string;
  benefits: { title: string; body: string; icon: LucideIcon }[];
  processEyebrow: string;
  processTitle: string;
  processBody: string;
  steps: { title: string; body: string }[];
  cta: string;
  explore: string;
};

const copy: Record<Locale, StudentCopy> = {
  ar: {
    eyebrow: 'الطالب أولاً',
    headline: 'مساحة تبدأ من احتياجك، وترافق خطواتك.',
    body: 'نضع احتياجات الطالب في البداية: مكان هادئ للدراسة، وكهرباء وإنترنت يساعدانك على متابعة المحاضرات والبحث، إلى جانب مسارات للتعلّم والتطوّر.',
    photoCaption: 'مساحة تساعدك على التركيز ومواصلة الدراسة',
    benefits: [
      { title: 'مكان للدراسة', body: 'مساحة هادئة تساعدك على التركيز والعمل الفردي أو الجماعي.', icon: Armchair },
      { title: 'الكهرباء والطاقة', body: 'واصل دراستك واشحن أجهزتك داخل المساحة.', icon: Zap },
      { title: 'إنترنت للدراسة', body: 'تابع محاضراتك وأبحاثك واحتياجاتك التعليمية.', icon: Wifi },
    ],
    processEyebrow: 'خطوتك التالية',
    processTitle: 'كيف تبدأ؟',
    processBody: 'طلبك يمر بخطوات واضحة، والفريق يراجعه قبل تأكيد أي مقعد.',
    steps: [
      { title: 'املأ نموذج الطالب', body: 'أدخل بيانات التواصل ووضّح طلبك من خلال نموذج الالتحاق.' },
      { title: 'أرسل الرسالة عبر واتساب', body: 'يفتح الموقع رسالة جاهزة؛ لن يصل الطلب للفريق حتى تضغط «إرسال» داخل واتساب.' },
      { title: 'انتظر مراجعة الفريق', body: 'يراجع الفريق الطلب ويتواصل معك. إرسال الطلب لا يعني القبول النهائي.' },
    ],
    cta: 'اطلب مقعدك',
    explore: 'تعرّف على البرامج',
  },
  en: {
    eyebrow: 'Student first',
    headline: 'A space that starts with your needs and supports your next step.',
    body: 'Student needs come first: a quiet place to study, electricity and internet to support lectures and research, alongside learning and development tracks.',
    photoCaption: 'A place to focus and keep learning',
    benefits: [
      { title: 'A place to study', body: 'A calm environment for focused individual work and group study.', icon: Armchair },
      { title: 'Power access', body: 'Keep studying and charge your devices inside the space.', icon: Zap },
      { title: 'Internet for learning', body: 'Access lectures, research and the digital resources you need.', icon: Wifi },
    ],
    processEyebrow: 'Your next step',
    processTitle: 'How to get started',
    processBody: 'Your request follows a clear process, and the team reviews it before confirming a seat.',
    steps: [
      { title: 'Complete the student form', body: 'Enter your contact details and explain what you are requesting.' },
      { title: 'Send the WhatsApp message', body: 'The site opens a prepared message. The team receives it only after you press Send in WhatsApp.' },
      { title: 'Wait for the team review', body: 'The team reviews your request and follows up. Sending a request does not guarantee acceptance.' },
    ],
    cta: 'Request a seat',
    explore: 'Explore programs',
  },
};

export function StudentSection({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const hallAsset = getAssetIfAllowed('hall');

  return (
    <section id="student-first" aria-labelledby="student-first-title" className="relative overflow-hidden bg-canvas py-20 sm:py-24 lg:py-28">
      <Container size="wide">
        <MotionReveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-gold" />
              {c.eyebrow}
            </p>
            <h2 id="student-first-title" className="font-display text-3xl font-extrabold leading-[1.35] text-navy sm:text-5xl sm:leading-[1.25]">
              {c.headline}
            </h2>
            <p className="mt-6 max-w-[48ch] text-base leading-8 text-ink-secondary sm:text-lg sm:leading-9">
              {c.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={localePath(locale, 'join')}
                className="alq-pressable group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 font-display font-bold text-white shadow-md transition-colors hover:bg-brand-hover"
              >
                <span>{c.cta}</span>
                <ArrowIcon className="alq-btn-arrow h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, 'programs')}
                className="alq-pressable inline-flex min-h-12 items-center rounded-full border border-navy/20 px-6 py-3 font-semibold text-navy transition-colors hover:border-navy/45 hover:bg-surface/80"
              >
                {c.explore}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="group relative isolate aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-navy/10 bg-stone shadow-[0_24px_60px_rgba(16,26,79,.13)] sm:rounded-[2.25rem]"
              data-photo-asset={hallAsset?.id}
            >
              {hallAsset ? (
                <Image
                  src={hallAsset.webpSrc}
                  alt={pickText(hallAsset.alt, locale)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ objectPosition: hallAsset.focalPoint ?? 'center center' }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div aria-hidden="true" className="absolute inset-0 bg-stone alq-paper-grid" />
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-navy/75 via-transparent to-transparent" />
              <p className="absolute inset-x-5 bottom-5 font-display text-lg font-bold text-white sm:inset-x-8 sm:bottom-8 sm:text-2xl">
                {c.photoCaption}
              </p>
              <span aria-hidden="true" className="absolute end-5 top-5 rounded-full border border-white/35 bg-navy/55 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:end-7 sm:top-7">
                ALQASER · 01
              </span>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <MotionReveal key={benefit.title} delay={index * 70} distance={14} className="h-full">
                <SpotlightCard
                  glowColor="rgb(255 194 51 / 0.16)"
                  className="group h-full rounded-2xl border border-navy/10 bg-surface/90 p-6 shadow-[0_8px_26px_rgba(16,26,79,.045)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[0_18px_36px_rgba(16,26,79,.09)] sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-navy transition-all duration-300 group-hover:scale-105 group-hover:bg-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-gold-ink">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy sm:text-2xl">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-secondary sm:text-base">{benefit.body}</p>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>

        <MotionReveal className="dark-surface mt-16 overflow-hidden rounded-[1.75rem] bg-navy px-6 py-8 text-white shadow-lg sm:mt-20 sm:rounded-[2.25rem] sm:px-10 sm:py-12 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold tracking-[0.18em] text-gold">{c.processEyebrow}</p>
              <h3 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{c.processTitle}</h3>
              <p className="mt-4 max-w-[34ch] text-sm leading-7 text-white/75 sm:text-base">{c.processBody}</p>
            </div>
            <ol className="grid gap-7 sm:grid-cols-3 lg:col-span-8">
              {c.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group relative border-s-2 border-white/20 ps-4 transition-colors duration-200 hover:border-gold sm:ps-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/12 font-mono text-xl font-bold text-gold transition-colors duration-200 group-hover:bg-gold group-hover:text-navy">
                    0{index + 1}
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold sm:text-xl">{step.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-white/75">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
