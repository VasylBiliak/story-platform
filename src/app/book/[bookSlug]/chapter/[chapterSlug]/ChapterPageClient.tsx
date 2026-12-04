"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Book, Chapter } from "@/lib/types";
import { Paywall } from "@/components/chapter/Paywall";
import { LockIcon } from "@/components/ui/LockIcon";
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";
import { ChapterNavigation } from "@/components/chapterNavigation/ChapterNavigation";
import ChapterImages from "@/components/chapterImages/ChapterImages";

export default function ChapterPageClient() {
  const params = useParams();
  const bookSlug = params.bookSlug as string;
  const chapterSlug = params.chapterSlug as string;
  const searchParams = useSearchParams();

  const [book, setBook] = useState<Book | null>(null);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'cancelled' | null>(null);

  useEffect(() => {
    // Check for payment status in URL
    const payment = searchParams.get('payment');
    if (payment === 'success') {
      setPaymentStatus('success');
    } else if (payment === 'cancelled') {
      setPaymentStatus('cancelled');
    }

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch book data from backend API
        const bookResponse = await fetch(`/api/books/${encodeURIComponent(bookSlug)}`);
        const bookPayload = await bookResponse.json();

        if (!bookPayload?.success || !bookPayload.data) {
          setError(bookPayload?.error || "Book not found");
          setBook(null);
          setChapter(null);
          setChapters([]);
          setLoading(false);
          return;
        }

        const foundBook = bookPayload.data;
        const foundChapter = foundBook.chapters?.find((c: Chapter) => c.slug === chapterSlug);
        const allChapters = foundBook.chapters || [];

        setBook(foundBook);
        setChapter(foundChapter || null);
        setChapters(allChapters);
      } catch (err) {
        console.error("Error loading chapter data:", err);
        setError("Failed to load chapter data");
        setBook(null);
        setChapter(null);
        setChapters([]);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [bookSlug, chapterSlug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-busy="true">
        <div className="mx-auto mb-10 max-w-xl space-y-3 text-center">
          <div className="mx-auto h-10 w-3/4 animate-pulse rounded-lg bg-bg-tertiary/70" />
          <div className="mx-auto h-4 w-1/2 animate-pulse rounded-full bg-bg-tertiary/50" />
        </div>
        <div className="surface rounded-3xl p-6 sm:p-12 space-y-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-4 animate-pulse rounded-full bg-bg-tertiary/40" style={{ width: `${92 - (i % 3) * 9}%` }} />
          ))}
        </div>
        <span className="sr-only">Loading chapter</span>
      </div>
    );
  }

  if (error || !book || !chapter) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h1 className="text-4xl text-text-primary mb-3">Chapter not found</h1>
        <p className="text-text-secondary mb-8">
          {error || "The chapter you are looking for does not exist."}
        </p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-xl border border-accent-primary/55 px-5 font-semibold text-accent-primary-hover transition-colors hover:border-accent-primary hover:bg-accent-primary/10"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Payment Status Banner */}
      {paymentStatus === 'success' && (
        <div className="mb-6 p-4 rounded-xl border border-success/30 bg-status-success-bg text-status-success" role="status">
          <p className="font-medium">Payment successful. You now have access to this chapter.</p>
        </div>
      )}
      {paymentStatus === 'cancelled' && (
        <div className="mb-6 p-4 rounded-xl border border-warning/30 bg-status-warning-bg text-status-warning" role="status">
          <p className="font-medium">Payment cancelled. You can try purchasing this chapter again.</p>
        </div>
      )}

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-text-tertiary mb-8 min-w-0">
        <Link href="/" className="shrink-0 hover:text-accent-primary-hover transition-colors">
          Home
        </Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link
          href={`/book/${book.id}`}
          className="hover:text-accent-primary-hover transition-colors truncate min-w-0 max-w-[40%] sm:max-w-xs"
        >
          {book.title}
        </Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-secondary truncate min-w-0" aria-current="page">{chapter.title}</span>
      </nav>
      
      {/* Chapter Header */}
      
      
      <header className="mb-8 text-center">
        <div className="flex items-center justify-between">
          {/*<div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${chapter.isFree
                ? "bg-status-success-bg text-status-success"
                : "bg-status-warning-bg text-status-warning"
                }`}
            >
              {chapter.isFree ? (
                <>
                  <BookOpenIcon className="w-4 h-4" />
                  FREE
                </>
              ) : (
                <>
                  <LockIcon className="w-4 h-4" />
                  PREMIUM
                </>
              )}
            </span>

            {!chapter.isFree && (
              <div className="flex items-center gap-2">
                {chapter.discount && chapter.discount > 0 && chapter.price && (
                  <span className="text-xs text-text-tertiary line-through">
                    ${chapter.price.toFixed(2)}
                  </span>
                )}
                <span className="text-lg font-bold text-accent-primary">
                  ${(chapter.finalPrice || 0).toFixed(2)}
                </span>
                {chapter.discount && chapter.discount > 0 && (
                  <span className="text-xs text-text-tertiary">
                    -{chapter.discount}%
                  </span>
                )}
              </div>
            )}
          </div>
          */}
        </div>
        <h1 className="text-4xl sm:text-5xl text-text-primary mb-3 break-words">
          {chapter.title}
        </h1>
        <p className="text-text-tertiary">
          From{" "}
          <Link
            href={`/book/${book.id}`}
            className="link-accent font-medium"
          >
            {book.title}
          </Link>{" "}
          by {book.author}
        </p>
      </header>

      <ChapterNavigation chapters={chapters} currentSlug={chapter.slug} bookId={book.id} />
      {/* Chapter Content */}
      <article className="surface rounded-3xl overflow-hidden">
        {chapter.isFree || chapter.purchased ? (
          <div className="px-5 py-10 sm:px-12 sm:py-14">
            <div className="reading">
              {chapter.content.split("\n\n").map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>

            <ChapterImages images={chapter.images || []} />

            <div className="mt-12 pt-8 border-t border-border">
              <div className="rounded-2xl border border-accent-primary/25 bg-accent-primary/10 bg-(image:--gradient-surface) p-6 sm:p-8 text-center">
                <h3 className="font-display text-2xl text-text-primary mb-2">Enjoying the story?</h3>
                <p className="text-text-secondary mb-6">
                  {chapter.isFree
                    ? "This chapter is free to read. Enjoy the content!"
                    : "You've purchased this chapter. Thanks for your support!"
                  }
                </p>

                <Link
                  href={`/book/${book.id}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action px-7 font-semibold text-text-on-accent shadow-[0_12px_28px_-14px_rgb(112_56_165/0.95)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-none hover:bg-accent-strong-hover active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                >
                  <BookOpenIcon className="w-4 h-4" />
                  Browse chapters
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <Paywall chapter={chapter} />
        )}
      </article>

      <ChapterNavigation chapters={chapters} currentSlug={chapter.slug} bookId={book.id} />

      {/* Navigation */}
      <nav className="mt-6 flex items-center justify-between" aria-label="Back to book">
        <Link
          href={`/book/${book.id}`}
          className="inline-flex min-h-11 items-center rounded-lg pr-3 text-text-secondary hover:text-text-primary font-medium transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to book
        </Link>
      </nav>
    </div>
  );
}
