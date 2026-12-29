import type { Locale } from '@alqaser/contracts';
import { Container } from '@/components/layout/Container';

const faq = {
  ar: { title: 'أسئلة الطلاب', items: [
    ['هل المكان مجاني؟', 'نعم، المقعد والكهرباء والإنترنت مجانية للطالب.'],
    ['هل الطباعة مجانية؟', 'خدمة الطباعة مدعومة. اسأل الفريق عن تفاصيلها قبل الطباعة.'],
    ['من يستطيع الاستفادة؟', 'المساحة موجهة لطلبة الجامعات والشباب.'],
    ['متى وأين؟', 'يومياً عدا الجمعة، من 9:00 صباحاً إلى 1:00 ظهراً. غزة، النصر، مقابل المحكمة الشرعية.'],
    ['هل إرسال الطلب يعني القبول؟', 'لا. يراجع الفريق طلبك ويرد عليك.'],
    ['ماذا لو امتلأ المكان؟', 'تواصل مع الفريق عبر واتساب قبل الحضور للتأكد من توفر مقعد.'],
  ] },
  en: { title: 'Student questions', items: [
    ['Is it free?', 'Yes. The seat, power and internet are free for students.'],
    ['Is printing free?', 'Printing is subsidised. Ask the team for details before printing.'],
    ['Who is it for?', 'University students and young people.'],
    ['When and where?', 'Daily except Friday, 9:00 AM to 1:00 PM. Al-Nasr, Gaza, opposite the Sharia Court.'],
    ['Does applying guarantee a place?', 'No. The team reviews your request and replies.'],
    ['What if the space is full?', 'Message the team on WhatsApp before you come to check for a seat.'],
  ] },
};

export function FaqSection({ locale }: { locale: Locale }) {
  const c = faq[locale];
  return (
    <section className="bg-[#fff8ea] py-20">
      <Container size="wide">
        <h2 className="mb-8 font-display text-4xl font-extrabold text-[#101a4f]">{c.title}</h2>
        {c.items.map(([q, a]) => (
          <details key={q} className="border-t-2 border-[#101a4f] py-5">
            <summary className="cursor-pointer font-display text-xl font-bold text-[#101a4f]">{q}</summary>
            <p className="mt-3 text-lg text-[#3f4c67]">{a}</p>
          </details>
        ))}
      </Container>
    </section>
  );
}
