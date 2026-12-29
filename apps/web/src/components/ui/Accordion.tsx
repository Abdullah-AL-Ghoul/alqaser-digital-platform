'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AccordionEntry {
  id: string;
  index?: string;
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
        <AccordionPrimitive.Item key={item.id} value={item.id} className="group">
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between gap-4 py-5 text-start font-display text-lg sm:text-xl font-semibold text-ink hover:text-brand transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
              <span className="flex items-baseline gap-4">
                {item.index && (
                  <span className="font-mono text-xs font-semibold text-cyan-ink alq-tabular shrink-0">
                    {item.index}
                  </span>
                )}
                <span>{item.title}</span>
              </span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-brand"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="alq-accordion-content overflow-hidden">
            <p className="pb-6 ps-0 sm:ps-9 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
              {item.content}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
