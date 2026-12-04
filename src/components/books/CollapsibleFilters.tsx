"use client";

import React, { useState } from "react";
import { FilterDropdown } from "./FilterDropdown";
import { BooksSearchInput } from "./BooksSearchInput";
import { BooksSortRadio } from "./BooksSortRadio";
import { MAX_GENRES_PER_BOOK } from "@/lib/constants/genres";
import { MAX_TAGS_PER_CHAPTER } from "@/lib/constants/tags";

type SortOrder = "newest" | "oldest";

interface CollapsibleFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  sortOrder: SortOrder;
  onSortChange: (value: SortOrder) => void;
  availableGenres: string[];
  selectedGenres: string[];
  onGenreToggle: (genre: string) => void;
  onClearGenres: () => void;
  availableTags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  onClearTags: () => void;
  isLoading?: boolean;
}

export function CollapsibleFilters({
  searchQuery,
  onSearchChange,
  onSearch,
  sortOrder,
  onSortChange,
  availableGenres,
  selectedGenres,
  onGenreToggle,
  onClearGenres,
  availableTags,
  selectedTags,
  onTagToggle,
  onClearTags,
  isLoading = false,
}: CollapsibleFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasActiveFilters = selectedGenres.length > 0 || selectedTags.length > 0;

  const activeCount = selectedGenres.length + selectedTags.length;

  return (
    <div className="flex flex-col gap-4">
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls="library-filters"
        className={`flex w-full sm:w-auto sm:self-start min-h-11 items-center justify-center gap-2.5 rounded-xl border px-4 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
          hasActiveFilters || isExpanded
            ? "border-accent-primary/60 bg-accent-primary/10 text-text-primary"
            : "border-border text-text-secondary hover:border-border-hover hover:text-text-primary"
        }`}
      >
        <svg className="h-4.5 w-4.5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h18M6 12h12m-8 7h4" />
        </svg>
        <span className="text-sm font-semibold">
          {isExpanded ? "Hide filters" : "Show filters"}
        </span>
        {hasActiveFilters && (
          <span className="min-w-5 rounded-full bg-accent-strong px-1.5 py-0.5 text-center text-xs font-semibold text-text-on-accent tabular-nums">
            {activeCount}
          </span>
        )}
        <svg
          className={`h-4 w-4 text-text-tertiary transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Collapsible Filter Section */}
      {isExpanded && (
        <div
          id="library-filters"
          className="surface animate-panel-in flex flex-col gap-5 rounded-2xl p-4 sm:p-5"
        >
          {/* Search and Sort Row */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="w-full md:flex-1">
              <BooksSearchInput
                value={searchQuery}
                onChange={onSearchChange}
                onSearch={onSearch}
                isLoading={isLoading}
              />
            </div>
            <BooksSortRadio
              value={sortOrder}
              onChange={onSortChange}
              disabled={isLoading}
            />
          </div>

          {/* Genre and Tag Dropdowns */}
          <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:flex-wrap sm:items-center">
            <FilterDropdown
              label="Genres"
              options={availableGenres}
              selected={selectedGenres}
              onToggle={onGenreToggle}
              onClear={onClearGenres}
              maxSelections={MAX_GENRES_PER_BOOK}
              disabled={isLoading}
            />
            <FilterDropdown
              label="Tags"
              options={availableTags}
              selected={selectedTags}
              onToggle={onTagToggle}
              onClear={onClearTags}
              maxSelections={MAX_TAGS_PER_CHAPTER}
              disabled={isLoading}
            />

            {/* Clear All Button */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  onClearGenres();
                  onClearTags();
                }}
                disabled={isLoading}
                className="min-h-11 self-start rounded-lg px-3 text-sm font-medium text-accent-primary transition-colors hover:bg-accent-primary/10 hover:text-accent-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto sm:self-center"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
