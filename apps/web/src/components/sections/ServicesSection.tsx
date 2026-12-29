import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { CORE_SERVICES } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { AlqaserAccordion } from '@/components/ui/Accordion';
import { MotionReveal } from '@/components/feedback/MotionReveal';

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
        <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow={dict.home.servicesEyebrow}
              title={dict.home.servicesHeadline}
              description={dict.home.servicesDescription}
            />
          </div>
          <div className="lg:col-span-7">
            <AlqaserAccordion items={accordionItems} defaultValue={CORE_SERVICES[0]?.id} />
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
