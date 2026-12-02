'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemContent {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: AccordionItemContent[];
  defaultValue?: string;
  className?: string;
}

export function FAQAccordion({ items, defaultValue, className }: FAQAccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn('divide-y divide-line/80 rounded-3xl border border-line/80 bg-white', className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="group px-5 sm:px-7"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex min-h-[4.75rem] flex-1 items-center justify-between gap-5 py-4 text-left text-[1.02rem] font-bold text-ink transition hover:text-primary sm:text-[1.08rem] [&[data-state=open]>span>svg]:rotate-45">
              <span>{item.question}</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-tint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Plus
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200"
                />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden text-[0.98rem] leading-7 text-muted data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pb-6 pr-10">{item.answer}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
