"use client";

import { Book } from "@/lib/types";
import { RemotwBooksGrid } from "@/components/books/RemotwBooksGrid";
import { LoadMoreButton } from "@/components/ui/LoadMoreButton/LoadMoreButton";
import { Button } from "@/components/ui/Button/Button";
import { BooksGridSkeleton, EmptyState } from "./BooksGridStates";

type ExtendedBook = Book & { isLocal?: boolean };

interface BooksSectionProps {
  books: ExtendedBook[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  loadMore: () => void;
  emptyMessage?: string;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
}

export function BooksSection({
  books,
  isLoading,
  isLoadingMore,
  hasMore,
  loadMore,
  emptyMessage = "No books available.",
  emptyAction,
}: BooksSectionProps) {
  return (
    <div>
      {isLoading && books.length === 0 ? (
        <BooksGridSkeleton count={4} />
      ) : books.length === 0 ? (
        <EmptyState
          title={emptyMessage}
          action={
            emptyAction && (
              <Button variant="primary" onClick={emptyAction.onClick}>
                {emptyAction.label}
              </Button>
            )
          }
        />
      ) : (
        <>
          <RemotwBooksGrid books={books} />
          <LoadMoreButton
            onClick={loadMore}
            isLoading={isLoadingMore}
            hasMore={hasMore}
          />
        </>
      )}
    </div>
  );
}
