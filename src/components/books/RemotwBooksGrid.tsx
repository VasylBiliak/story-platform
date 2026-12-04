"use client";

import { BookCard } from "@/components/book/BookCard";
import { Book } from "@/lib/types";
import { BOOK_GRID_CLASS } from "./BooksGridStates";

type ExtendedBook = Book & { isLocal?: boolean };

interface Props {
  books: ExtendedBook[];
}

export function RemotwBooksGrid({ books }: Props) {
  if (!books.length) {
    return (
      <p className="text-text-secondary text-center py-12">
        No books available.
      </p>
    );
  }

  return (
    <div>
      <h3 className="mb-5 font-display text-2xl text-text-primary">
        Books
      </h3>
      <div className={BOOK_GRID_CLASS}>
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
