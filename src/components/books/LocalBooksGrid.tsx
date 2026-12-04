"use client";

import React, { useState } from 'react';
import { useLocalBooks } from "@/lib/local-books/hooks/useLocalBooks";
import { BookCard } from "@/components/book/BookCard";
import { motion, AnimatePresence } from "framer-motion";
import { BOOK_GRID_CLASS } from "./BooksGridStates";

export function LocalBooksGrid() {
  const { localBooks, isLoaded } = useLocalBooks();
  const [isOpen, setIsOpen] = useState(false);

  if (!isLoaded || localBooks.length === 0) {
    return null;
  }

  return (
    <div className="mb-8 border-t border-border pt-6">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="group flex w-full min-h-12 items-center justify-between gap-4 rounded-xl px-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
      >
        <span className="flex items-center gap-3">
          <span className="font-display text-2xl text-text-primary transition-colors group-hover:text-accent-primary-hover">
            Local books
          </span>
          <span className="chip tabular-nums">{localBooks.length}</span>
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-accent-primary transition-colors group-hover:border-accent-primary/60"
        >
          <svg 
            width="20"
            height="20"
            aria-hidden="true"
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className={`${BOOK_GRID_CLASS} mt-5 py-1`}>
              {localBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}