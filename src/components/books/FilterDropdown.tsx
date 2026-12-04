"use client";

import React, { useState, useRef, useEffect } from "react";

interface FilterDropdownProps {
  label: string;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
  onClear: () => void;
  maxSelections?: number;
  disabled?: boolean;
}

/**
 * Checkbox multi-select used by the book forms and the library filters.
 * While open, the header becomes a search input; the list closes when the
 * cursor leaves the header and list together, on outside click, or on Escape.
 */
export function FilterDropdown({
  label,
  options,
  selected,
  onToggle,
  onClear,
  maxSelections = 3,
  disabled = false,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // The search query only lives while the list is open; selections are untouched
  const closeDropdown = () => {
    setIsOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const canAddMore = selected.length < maxSelections;

  const normalizedQuery = query.trim().toLowerCase();
  const visibleOptions = normalizedQuery
    ? options.filter((option) => option.toLowerCase().includes(normalizedQuery))
    : options;

  const headerClassName = `flex items-center justify-between gap-2 w-full sm:w-64 min-h-11 px-3.5 py-2 bg-bg-sunken border rounded-xl text-left transition-[border-color,box-shadow] duration-150 focus:outline-none focus-visible:border-accent-primary focus-visible:ring-3 focus-visible:ring-accent-primary/25 ${
    isOpen
      ? "border-accent-primary ring-3 ring-accent-primary/20"
      : "border-border hover:border-border-hover"
  } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  const selectedCount = selected.length > 0 && (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
        selected.length >= maxSelections
          ? "bg-warning-bg text-warning"
          : "bg-accent-primary/15 text-accent-primary-hover"
      }`}
      aria-label={`${selected.length} of ${maxSelections} selected`}
    >
      {selected.length}/{maxSelections}
    </span>
  );

  const chevron = (
    <svg
      className={`w-4 h-4 shrink-0 text-text-tertiary transition-transform duration-200 ${isOpen ? "rotate-180 text-accent-primary" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );

  return (
    <div
      className="relative"
      ref={dropdownRef}
      onMouseLeave={isOpen ? closeDropdown : undefined}
    >
      {isOpen ? (
        <div className={headerClassName}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              // Keep Enter from submitting the surrounding form
              if (e.key === "Enter") e.preventDefault();
              if (e.key === "Escape") closeDropdown();
            }}
            placeholder={`Search ${label.toLowerCase()}`}
            aria-label={`Search ${label.toLowerCase()}`}
            autoFocus
            className="flex-1 min-w-0 bg-transparent text-sm text-text-primary placeholder-text-tertiary outline-none"
          />
          <div className="flex items-center gap-1.5">
            {selectedCount}
            <button
              type="button"
              onClick={closeDropdown}
              aria-label={`Close ${label.toLowerCase()} list`}
              className="-mr-1.5 flex h-8 w-8 items-center justify-center rounded-lg hover:bg-amethyst-royal/40"
            >
              {chevron}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (disabled) return;
            if (isOpen) closeDropdown();
            else setIsOpen(true);
          }}
          disabled={disabled}
          aria-expanded={isOpen}
          className={headerClassName}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-[0.9375rem] font-medium text-text-primary truncate">
              {label}
            </span>
            {selectedCount}
          </div>
          {chevron}
        </button>
      )}

      {isOpen && (
        // Padding instead of margin so the gap below the header still counts as inside the dropdown
        <div className="absolute left-0 z-50 w-full sm:w-64 max-w-[calc(100vw-2rem)] pt-2">
          <div className="animate-panel-in overflow-y-auto overscroll-contain rounded-xl border border-border-hover bg-bg-secondary bg-(image:--gradient-surface) shadow-raised max-h-[min(18rem,55vh)]">
            <div className="p-1.5">
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    closeDropdown();
                  }}
                  className="mb-1 flex w-full min-h-9 items-center justify-center rounded-lg border-b border-border text-xs font-semibold text-accent-primary transition-colors hover:bg-amethyst-royal/40 hover:text-accent-primary-hover"
                >
                  Clear all
                </button>
              )}
              {options.length === 0 ? (
                <p className="text-sm text-text-tertiary py-3 px-3">No options available</p>
              ) : visibleOptions.length === 0 ? (
                <p className="text-sm text-text-tertiary py-3 px-3">No matching {label.toLowerCase()} found</p>
              ) : (
                visibleOptions.map((option) => {
                  const isSelected = selected.includes(option);
                  const canSelect = !isSelected && canAddMore;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        if (canSelect || isSelected) {
                          onToggle(option);
                        }
                      }}
                      disabled={!canSelect && !isSelected}
                      aria-pressed={isSelected}
                      className={`w-full min-h-11 sm:min-h-9 text-left px-2.5 py-1.5 rounded-lg transition-colors text-sm ${
                        isSelected
                          ? "bg-accent-strong/35 text-text-primary"
                          : "text-text-secondary hover:bg-amethyst-royal/45 hover:text-text-primary"
                      } ${!canSelect && !isSelected ? "opacity-45 cursor-not-allowed hover:bg-transparent" : ""}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4.5 h-4.5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                          isSelected ? "bg-accent-strong border-accent-primary" : "border-amethyst-lavender/35 bg-bg-sunken"
                        }`}>
                          {isSelected && (
                            <svg className="w-3 h-3 text-text-on-accent" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="truncate">{option}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
