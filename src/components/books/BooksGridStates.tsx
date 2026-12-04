import React from "react";

/** Shared responsive grid for book cards: 2 columns on phones, 3 on tablets, 4 on desktop */
export const BOOK_GRID_CLASS =
  "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6";

export function BooksGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={BOOK_GRID_CLASS} aria-busy="true" aria-label="Loading books">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-border bg-bg-secondary/70"
        >
          <div className="aspect-2/3 w-full animate-pulse bg-bg-tertiary/60" />
          <div className="space-y-2 p-3 sm:p-4">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-bg-tertiary/70" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-bg-tertiary/50" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-amethyst-lavender/25 bg-bg-sunken/40 px-6 py-14 text-center">
      <svg className="h-10 w-10 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.04A8.97 8.97 0 006 3.75c-1.05 0-2.06.18-3 .51v14.25A8.99 8.99 0 016 18c2.3 0 4.4.87 6 2.29m0-14.25a8.97 8.97 0 016-2.29c1.05 0 2.06.18 3 .51v14.25A8.99 8.99 0 0018 18a8.97 8.97 0 00-6 2.29m0-14.25v14.25" />
      </svg>
      <p className="font-display text-2xl text-text-primary">{title}</p>
      {description && <p className="max-w-sm text-text-secondary">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
