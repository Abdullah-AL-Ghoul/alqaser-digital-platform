import type { Locale } from '@alqaser/contracts';
import { Container } from '@/components/layout/Container';
import { AlqaserAccordion } from '@/components/ui/Accordion';
import { MotionReveal } from '@/components/feedback/MotionReveal';

const faq = {
  ar: {
    eyebrow: 'إجابات سريعة',
    title: 'أسئلة الطلاب',
    items: [
      ['هل المكان مجاني؟', 'نعم، المقعد والكهرباء والإنترنت متاحة للطالب مجاناً.'],
      ['هل الطباعة مجانية؟', 'خدمة الطباعة مدعومة. اسأل الفريق عن تفاصيلها قبل الطباعة.'],
      ['من يستطيع الاستفادة؟', 'المساحة موجهة لطلبة الجامعات والشباب.'],
      ['ما هي مواعيد الدوام؟', 'يومياً عدا الجمعة، من 9:00 صباحاً إلى 1:00 ظهراً. تواصل معنا قبل الزيارة للتأكد من توفر مقعد.'],
      ['هل إرسال الطلب يعني القبول؟', 'لا. إرسال الطلب لا يعني القبول النهائي؛ يراجع الفريق الطلب ويرد عليك.'],
      ['ماذا أفعل إذا لم تتوفر مقاعد؟', 'تواصل مع الفريق عبر واتساب قبل الحضور للاستفسار عن توفر مقعد.'],
    ],
  },
  en: {
    eyebrow: 'Quick answers',
    title: 'Student questions',
    items: [
      ['Is the space free?', 'The study seat, electricity and internet are provided to students free of charge.'],
      ['Is printing free?', 'Printing is subsidised. Ask the team about the details before printing.'],
      ['Who can use the space?', 'The space is intended for university students and young people.'],
      ['What are the opening hours?', 'Daily except Friday, 9:00 AM to 1:00 PM. Contact us before visiting to check for a seat.'],
      ['Does an application guarantee admission?', 'No. Sending a request is not final admission; the team reviews it and replies.'],
      ['What if no seats are available?', 'Contact the team on WhatsApp before visiting to ask about seat availability.'],
    ],
  },
} as const;

export function FaqSection({ locale }: { locale: Locale }) {
  const content = faq[locale];
  const accordionItems = content.items.map(([question, answer], idx) => ({
    id: `faq-${idx + 1}`,
    index: String(idx + 1).padStart(2, '0'),
    title: question,
    content: answer,
  }));

  return (
    <section
      id="student-faq"
      aria-labelledby="student-faq-title"
      className="bg-canvas py-16 sm:py-20"
    >
      <Container size="wide">
        <MotionReveal className="space-y-8">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-bold text-gold-ink">
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-gold" />
              {content.eyebrow}
            </p>
            <h2
              id="student-faq-title"
              className="font-display text-3xl font-extrabold text-navy sm:text-4xl"
            >
              {content.title}
            </h2>
          </div>

          <AlqaserAccordion items={accordionItems} defaultValue="faq-1" className="border-t-2 border-navy" />
        </MotionReveal>
      </Container>
    </section>
  );
}
