"use client";

import { Button, Modal } from "@/components/ui";

interface Book {
  id: string;
  title: string;
  cover: string;
  author: string;
  createdAt: string;
}

interface Props {
  isOpen: boolean;
  books: Book[];
  selectedBookId: string | null;
  onSelectBook: (bookId: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function BookReplacementModal({
  isOpen,
  books,
  selectedBookId,
  onSelectBook,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Demo book limit reached"
      description="The demo allows up to 3 books. Choose the book you want to replace with the new one."
      maxWidth="max-w-2xl"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6"
        role="radiogroup"
        aria-label="Book to replace"
      >
        {books.map((book) => {
          const isSelected = selectedBookId === book.id;
          return (
            <button
              key={book.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectBook(book.id)}
              className={`text-left rounded-xl p-3 border transition-[border-color,background-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                isSelected
                  ? "surface-selected"
                  : "border-border bg-bg-sunken/50 hover:border-border-hover hover:bg-bg-tertiary/40"
              }`}
            >
              <div className="flex gap-4">
                <img
                  src={book.cover}
                  alt=""
                  className="w-14 h-20 object-cover rounded-md shrink-0 shadow-card"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-text-primary truncate">
                    {book.title}
                  </h3>
                  <p className="text-sm text-text-secondary truncate">{book.author}</p>
                  <p className="text-xs text-text-tertiary mt-1">
                    Created {new Date(book.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={onConfirm}
          disabled={!selectedBookId}
        >
          Replace selected book
        </Button>
      </div>
    </Modal>
  );
}
