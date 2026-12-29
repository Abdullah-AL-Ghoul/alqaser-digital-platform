import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { CORE_SERVICES } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';

export function ServicesSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: UiDictionary;
}) {
  const accordionItems = CORE_SERVICES.map((svc) => ({
    id: svc.id,
    index: svc.index,
    title: pickText(svc.title, locale),
    content: pickText(svc.description, locale),
  }));

  return (
    <Section id="services" surface="canvas" spacing="default">
      <Container size="wide">
        <SectionHeading eyebrow={dict.home.servicesEyebrow} title={dict.home.servicesHeadline} />
        <ul className="mt-10">
          {accordionItems.map((item) => (
            <li key={item.id} className="alq-rise grid gap-3 border-t-2 border-ink py-8 md:grid-cols-[6rem_1fr_1.3fr] md:items-baseline">
              <span aria-hidden="true" className="h-2 w-10 bg-[#ffc233]" />
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">{item.title}</h3>
              <p className="leading-relaxed text-ink-secondary">{item.content}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
