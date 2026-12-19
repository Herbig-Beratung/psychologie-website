"use client";

import { useState, type ReactNode } from "react";

export default function FaqAccordion({
  items,
}: {
  items: { q: string; a: ReactNode }[];
}) {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  function toggleItem(index: number) {
    setOpenItems((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openItems[i] ?? false;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div
            key={i}
            className="border border-border rounded-xl overflow-hidden"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-card hover:bg-primary-light/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
            >
              <span className="font-medium text-foreground text-sm sm:text-base">
                {item.q}
              </span>
              <svg
                className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-4 pt-1 bg-card"
              >
                <p className="text-sm text-muted leading-relaxed">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
