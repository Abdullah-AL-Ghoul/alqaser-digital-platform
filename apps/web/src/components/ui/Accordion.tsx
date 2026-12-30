'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AccordionEntry {
  id: string;
  index?: string;
  icon?: React.ReactNode;
  title: string;
  content: string;
}

export function AlqaserAccordion({
  items,
  defaultValue,
  className,
}: {
  items: AccordionEntry[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn('divide-y divide-line border-y border-line', className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="group relative transition-colors duration-200 data-[state=open]:bg-surface/65 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between gap-4 py-5 text-start font-display text-lg sm:text-xl font-bold text-navy hover:text-brand-hover transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
              <span className="flex items-center gap-3.5 sm:gap-4">
                {item.icon ? (
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-navy transition-colors duration-200 group-data-[state=open]:bg-gold">
                    {item.icon}
                  </span>
                ) : (
                  item.index && (
                    <span className="font-mono text-xs font-bold text-gold-ink alq-tabular shrink-0">
                      {item.index}
                    </span>
                  )
                )}
                <span>{item.title}</span>
              </span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy/20 text-navy transition-all duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-gold group-data-[state=open]:bg-gold">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="alq-accordion-content overflow-hidden">
            <p className="pb-6 ps-0 sm:ps-14 pe-6 max-w-[62ch] text-base leading-8 text-ink-secondary">
              {item.content}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
