import Link from 'next/link';
import type { Locale } from '@alqaser/contracts';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';

const copy = {
  ar: {
    free: 'مجاناً للطالب', cta: 'احجز مقعدك', how: 'كيف تسجّل؟',
    items: [['المقعد', 'مكان هادئ للدراسة والعمل.'], ['الكهرباء', 'اشحن أجهزتك وكمّل شغلك.'], ['الإنترنت', 'للمحاضرات والأبحاث والاختبارات.']],
    steps: [['عبّئ الطلب', 'اسمك ورقم جوالك.'], ['أرسله عبر واتساب', 'تُفتح رسالة جاهزة، اضغط «إرسال».'], ['انتظر الرد', 'يراجع الفريق طلبك. الإرسال لا يعني القبول النهائي.']],
  },
  en: {
    free: 'Free for students', cta: 'Request your seat', how: 'How to apply',
    items: [['A seat', 'A quiet place to study and work.'], ['Power', 'Charge your devices and keep going.'], ['Internet', 'For lectures, research and exams.']],
    steps: [['Fill in the form', 'Your name and phone number.'], ['Send it on WhatsApp', 'A prepared message opens. Press Send.'], ['Wait for a reply', 'The team reviews it. Sending does not guarantee a place.']],
  },
};

export function StudentSection({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const join = localePath(locale, 'join');
  return (
    <>
      <section className="bg-[#fff8ea] py-20">
        <Container size="wide">
          <h2 className="font-display text-4xl font-extrabold text-[#101a4f] sm:text-6xl">{c.free}</h2>
          <ul className="mt-10">
            {c.items.map(([title, text]) => (
              <li key={title} className="alq-rise grid gap-2 border-t-2 border-[#101a4f] py-8 md:grid-cols-2 md:items-center">
                <strong className="font-display text-3xl text-[#101a4f] sm:text-5xl">{title}</strong>
                <span className="text-lg text-[#3f4c67]">{text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-[#101a4f] py-20 text-white">
        <Container size="wide">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">{c.how}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {c.steps.map(([title, text], i) => (
              <li key={title} className="alq-rise border-t-4 border-[#ffc233] pt-5">
                <span className="font-display text-5xl font-extrabold text-[#ffc233]">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-white/80">{text}</p>
              </li>
            ))}
          </ol>
          <Link href={join} className="mt-12 inline-block rounded-full bg-[#ffc233] px-8 py-4 font-display font-bold text-[#101a4f]">{c.cta}</Link>
        </Container>
      </section>
      <div aria-hidden="true" className="h-20 bg-[#101a4f] md:hidden" />
      <Link href={join} className="fixed inset-x-4 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 rounded-full bg-[#ffc233] py-4 text-center font-display font-bold text-[#101a4f] shadow-lg md:hidden">{c.cta}</Link>
    </>
  );
}
