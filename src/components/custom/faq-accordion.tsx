// @polsia:user-owned — FAQ accordion styled in the Cothéra Studio design system.
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { FaqItem } from '@/lib/faq/content';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="ct-faq-list">
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id} className="ct-faq-item">
          <AccordionTrigger className="ct-faq-trigger">{item.question}</AccordionTrigger>
          <AccordionContent className="ct-faq-answer">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
