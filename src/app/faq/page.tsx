"use client";

import { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "Lorem ipsum dolor sit amet?",
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: 2,
    question: "Lorem ipsum?",
    answer: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
  },
  {
    id: 3,
    question: "Consectetur adipiscing elit?",
    answer: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
  },
  {
    id: 4,
    question: "Sed do eiusmod tempor?",
    answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    id: 5,
    question: "Ut enim ad minim veniam?",
    answer: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  }
];

function FAQItem({ id, question, answer }: { id: number; question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <div className="border-b border-border last:border-b-0">
      <h2 className="font-sans text-base sm:text-lg font-semibold">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(!isOpen)}
          className={`group flex w-full min-h-16 items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 focus:outline-none focus-visible:bg-amethyst-royal/30 ${
            isOpen ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {question}
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,border-color,background-color] duration-300 ${
              isOpen
                ? "rotate-180 border-accent-primary/60 bg-accent-strong/30 text-accent-primary-hover"
                : "border-border text-text-tertiary group-hover:border-border-hover"
            }`}
            aria-hidden="true"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-6 text-text-secondary leading-relaxed sm:px-6 max-w-[68ch]">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="mb-4 text-4xl text-text-primary sm:text-6xl">
        Frequently asked questions
      </h1>
      <p className="mb-10 text-text-secondary sm:text-lg">
        Answers about reading, buying chapters, and publishing your own books.
      </p>

      <div className="surface overflow-hidden rounded-2xl">
        {faqData.map((item) => (
          <FAQItem
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </div>
  );
}
