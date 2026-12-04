"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Book, Chapter } from "@/lib/types";
import { getBookById } from "@/lib/api/books";
import { getChaptersByBookSorted } from "@/lib/api/chapters";
import { BookForm } from "@/components/books/BookForm";
import { useAuth } from "@/components/auth/AuthProvider";

export default function EditBookPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = params.bookId as string;
  const { user, isLoading: authLoading } = useAuth();

  const [book, setBook] = useState<Book | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);

  // Auth guard - redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (authLoading || !user) return;

    const currentUser = user;

    async function loadBook() {
      const foundBook = await getBookById(bookId);
      if (!foundBook) {
        router.push("/dashboard/books");
        return;
      }

      if (foundBook.author !== (currentUser.name || currentUser.email)) {
        console.log("Access denied: Not the book author");
        router.push("/dashboard/books");
        return;
      }

      const bookChapters = await getChaptersByBookSorted(bookId);
      setBook(foundBook);
      setChapters(bookChapters);
      setLoading(false);
    }

    loadBook();
  }, [bookId, router, user, authLoading]);

  const handleSubmit = () => {
    router.push("/dashboard/books");
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl text-text-primary mb-3">Book not found</h1>
        <p className="text-text-secondary mb-6">
          The book you are trying to edit does not exist or has been removed.
        </p>
        <a
          href="/dashboard/books"
          className="link-accent font-medium"
        >
          Back to Dashboard
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6">
        <a
          href="/dashboard/books"
          className="inline-flex min-h-11 items-center rounded-lg pr-3 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </a>
      </div>

      <h1 className="text-4xl sm:text-5xl text-text-primary mb-2">Edit book</h1>
      <p className="text-text-secondary sm:text-lg mb-8">
        Update your book and chapter details.
      </p>

      <div className="card rounded-3xl p-5 sm:p-8">
        <BookForm
          mode="edit"
          initialData={{ book, chapters }}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}