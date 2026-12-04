"use client";

import React from "react";

type SortOrder = "newest" | "oldest";

interface BooksSortRadioProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
  disabled?: boolean;
}

const OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

/** Segmented control backed by native radio inputs (keyboard and screen-reader friendly) */
export function BooksSortRadio({
  value,
  onChange,
  disabled = false,
}: BooksSortRadioProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Sort books"
      className={`inline-flex shrink-0 rounded-xl border border-border bg-bg-sunken p-1 ${
        disabled ? "opacity-50" : ""
      }`}
    >
      {OPTIONS.map((option) => {
        const checked = value === option.value;
        return (
          <label
            key={option.value}
            className={`relative flex min-h-9 items-center rounded-lg px-4 text-sm font-medium transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-primary ${
              checked
                ? "bg-accent-strong bg-action text-text-on-accent shadow-[0_6px_16px_-10px_rgb(112_56_165/0.9)]"
                : "text-text-secondary hover:text-text-primary"
            } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            <input
              type="radio"
              name="sort"
              value={option.value}
              checked={checked}
              onChange={() => onChange(option.value)}
              disabled={disabled}
              className="sr-only"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}
