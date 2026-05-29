'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/content/faq';

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-card">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-stone-200 last:border-b-0">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="pressable flex w-full min-h-[3.75rem] items-start justify-between gap-4 px-6 py-5 text-left hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              aria-expanded={isOpen}
            >
              <span className="text-base font-semibold leading-snug text-stone-900">{item.question}</span>
              <ChevronDown
                className={`mt-0.5 h-5 w-5 flex-shrink-0 text-primary transition-transform duration-ui ease-out-emil ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            <div className="accordion-grid" data-open={isOpen}>
              <div className="accordion-grid-inner">
                <div className="bg-stone-50 px-6 pb-5 pt-1">
                  <p className="text-[15px] leading-relaxed text-stone-600">{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
