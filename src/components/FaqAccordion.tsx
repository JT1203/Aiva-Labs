"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqEntry[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#1F1B16]/10 border-y border-[#1F1B16]/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#1F1B16] transition-colors duration-150 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span>{item.question}</span>
                {isOpen ? (
                  <Minus className="h-4 w-4 shrink-0 text-[#1F1B16]" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-[#787065]" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-[#575046]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
