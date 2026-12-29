import type { Locale } from '@alqaser/contracts';
import { Container } from '@/components/layout/Container';

const faq = {
  ar: {
    title: 'أسئلة الطلاب',
    items: [
      ['هل المكان مجاني؟', 'نعم، المقعد والكهرباء والإنترنت متاحة للطالب مجاناً.'],
      ['هل الطباعة مجانية؟', 'خدمة الطباعة مدعومة. اسأل الفريق عن تفاصيلها قبل الطباعة.'],
      ['من يستطيع الاستفادة؟', 'المساحة موجهة لطلبة الجامعات والشباب.'],
      ['كيف أعرف مواعيد الحضور؟', 'تواصل مع فريق القصر عبر قنوات التواصل المنشورة قبل الزيارة للتأكد من المواعيد وتوفر مقعد.'],
      ['هل إرسال الطلب يعني القبول؟', 'لا. إرسال الطلب لا يعني القبول النهائي؛ يراجع الفريق الطلب ويرد عليك.'],
      ['ماذا أفعل إذا لم تتوفر مقاعد؟', 'تواصل مع الفريق عبر واتساب قبل الحضور للاستفسار عن توفر مقعد.'],
    ],
  },
  en: {
    title: 'Student questions',
    items: [
      ['Is the space free?', 'The study seat, electricity and internet are provided to students free of charge.'],
      ['Is printing free?', 'Printing is subsidised. Ask the team about the details before printing.'],
      ['Who can use the space?', 'The space is intended for university students and young people.'],
      ['How can I check visiting hours?', 'Contact the Alqaser team through the published channels before visiting to confirm current hours and seat availability.'],
      ['Does an application guarantee admission?', 'No. Sending a request is not final admission; the team reviews it and replies.'],
      ['What if no seats are available?', 'Contact the team on WhatsApp before visiting to ask about seat availability.'],
    ],
  },
} as const;

export function FaqSection({ locale }: { locale: Locale }) {
  const content = faq[locale];

  return (
    <section
      id="student-faq"
      aria-labelledby="student-faq-title"
      className="bg-[#fff8ea] py-16 sm:py-20"
    >
      <Container size="wide">
        <h2
          id="student-faq-title"
          className="mb-8 font-display text-3xl font-extrabold text-[#101a4f] sm:text-4xl"
        >
          {content.title}
        </h2>

        <div className="border-t-2 border-[#101a4f]">
          {content.items.map(([question, answer]) => (
            <details key={question} className="group border-b border-[#101a4f]/25">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 font-display text-lg font-bold text-[#101a4f] marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#855400] sm:text-xl">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#101a4f]/25 text-xl transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-6 pe-12 text-base leading-8 text-[#3f4c67] sm:text-lg">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
