import type { Locale } from '@alqaser/contracts';
import type { BreadcrumbItem } from '@/components/navigation/Breadcrumbs';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';

interface EditorialPageHeaderProps {
  locale: Locale;
  ariaLabel: string;
  items: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

/** Shared editorial masthead for public content pages in RTL and LTR. */
export function EditorialPageHeader({ locale, ariaLabel, items, eyebrow, title, description, children }: EditorialPageHeaderProps) {
  return (
    <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
      <Container size="wide" className="space-y-7">
        <Breadcrumbs locale={locale} ariaLabel={ariaLabel} items={items} />
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-[#101a4f]/10 bg-white/85 px-6 py-8 shadow-xs sm:px-9 sm:py-10 lg:px-12 lg:py-12">
          <div aria-hidden="true" className="absolute inset-y-0 end-0 w-1.5 bg-gradient-to-b from-[#ffc233] via-[#0efcfe]/65 to-[#101a4f]/20" />
          <div className="relative max-w-5xl">
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
            {children && <div className="mt-7 max-w-3xl">{children}</div>}
          </div>
        </div>
      </Container>
    </Section>
  );
}
