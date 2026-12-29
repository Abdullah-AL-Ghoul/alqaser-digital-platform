import {
  BookOpen,
  GraduationCap,
  Laptop,
  Users,
  Printer,
} from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { ServiceRecord } from '@/content/types';
import { pickText } from '@/content/types';

function ServiceIcon({ name }: { name: ServiceRecord['iconName'] }) {
  const cls = 'h-5 w-5 text-brand';
  switch (name) {
    case 'study':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'training':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'freelance':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'community':
      return <Users className={cls} aria-hidden="true" />;
    case 'logistics':
      return <Printer className={cls} aria-hidden="true" />;
  }
}

export function ServiceRowsList({
  services,
  locale,
}: {
  services: ServiceRecord[];
  locale: Locale;
}) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {services.map((service) => (
        <li
          key={service.id}
          className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start hover:bg-surface/65 transition-colors duration-150 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
        >
          <div className="md:col-span-1 flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-cyan-ink alq-tabular">
              {service.index}
            </span>
          </div>
          <div className="md:col-span-4 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft border border-info-border">
              <ServiceIcon name={service.iconName} />
            </span>
            <h3 className="font-display text-lg font-bold text-ink">
              {pickText(service.title, locale)}
            </h3>
          </div>
          <div className="md:col-span-7">
            <p className="text-[15px] sm:text-base text-ink-secondary leading-relaxed max-w-[60ch]">
              {pickText(service.description, locale)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
