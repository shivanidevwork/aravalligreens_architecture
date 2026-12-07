"use client";

import { useState, forwardRef, useId } from "react";

const AccordionItem = forwardRef(
  ({ title, children, className = "", defaultOpen = false }, ref) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const uid = useId();
    const headingId = `accordion-heading-${uid}`;
    const panelId = `accordion-content-${uid}`;

    return (
      <div
        ref={ref}
        className={`border border-stone-200 rounded-lg overflow-hidden bg-white ${className}`}
      >
        <button
          id={headingId}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left bg-white hover:bg-stone-50 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus:ring-0 focus:ring-stone-900 focus:ring-inset"
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span className="font-medium text-lg text-stone-900 pr-4">{title}</span>
          <svg
            className={`w-5 h-5 flex-shrink-0 text-stone-500 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
          className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-6 pb-6 pt-1 text-stone-600 leading-relaxed">{children}</div>
          </div>
        </div>
      </div>
    );
  }
);

AccordionItem.displayName = "AccordionItem";

export default function Accordion({ children, className = "" }) {
  return (
    <div className={`space-y-3 ${className}`} role="region" aria-label="Frequently Asked Questions">
      {children}
    </div>
  );
}

export { AccordionItem };
