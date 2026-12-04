"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Book, Chapter } from "@/lib/types";
import { getBookBySlug as getStaticBookBySlug } from "@/lib/api/books";
import { getChaptersByBookSorted as getStaticChaptersByBook } from "@/lib/api/chapters";
import { ChapterListItem } from "@/components/chapter/ChapterListItem";
import { BulkPurchaseSummary } from "@/components/chapter/BulkPurchaseSummary";
import { SelectAllChaptersControl } from "@/components/chapter/SelectAllChaptersControl";
import { SelectedValues } from "@/components/books/SelectedValues";
import { useAuth } from "@/components/auth/AuthProvider";
import { getLocalBookById, getLocalChaptersByBookId } from "@/lib/local-books/localBookStorage";
import { LocalBook, LocalChapter } from "@/lib/local-books/localBook.types";

export default function BookPageClient() {
  const params = useParams();
  const bookSlug = params.bookSlug as string;
  const searchParams = useSearchParams();
  const { user, isLoading } = useAuth();

  const [book, setBook] = useState<Book | LocalBook | null>(null);
  const [chapters, setChapters] = useState<Chapter[] | LocalChapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChapterIds, setSelectedChapterIds] = useState<Set<string>>(new Set());
  const [isBulkPurchasing, setIsBulkPurchasing] = useState(false);
  const [bulkPurchaseError, setBulkPurchaseError] = useState<string | null>(null);

  const loadData = async () => {
    // First check if it's a local book
    const localBook = getLocalBookById(bookSlug);

    if (localBook) {
      const localChapters = getLocalChaptersByBookId(bookSlug);
      setBook(localBook);
      setChapters(localChapters);
      setLoading(false);
      return;
    }

    // Fall back to API
    const foundBook = await getStaticBookBySlug(bookSlug);
    const foundChapters = foundBook ? await getStaticChaptersByBook(foundBook.id) : [];

    setBook(foundBook);
    setChapters(foundChapters);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [bookSlug]);

  // Check for payment status in URL
  useEffect(() => {
    const payment = searchParams.get('payment');
    if (payment === 'success') {
      // Reload data to update purchased status
      loadData();
    }
  }, [searchParams]);

  // Memoize eligible chapters (paid and not purchased)
  const eligibleChapters = useMemo(() => {
    return chapters.filter((c) => !c.isFree && !c.purchased);
  }, [chapters]);

  // Memoize total price of selected chapters
  const totalPrice = useMemo(() => {
    let total = 0;
    selectedChapterIds.forEach((id) => {
      const chapter = chapters.find((c) => c.id === id);
      if (chapter && chapter.finalPrice !== undefined) {
        total += chapter.finalPrice;
      }
    });
    return total;
  }, [selectedChapterIds, chapters]);

  // Handle chapter selection toggle
  const handleChapterToggle = (chapterId: string) => {
    setSelectedChapterIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(chapterId)) {
        newSet.delete(chapterId);
      } else {
        newSet.add(chapterId);
      }
      return newSet;
    });
  };

  // Handle select all toggle
  const handleSelectAllToggle = () => {
    if (selectedChapterIds.size === eligibleChapters.length) {
      setSelectedChapterIds(new Set());
    } else {
      const eligibleIds = eligibleChapters.map((c) => c.id);
      setSelectedChapterIds(new Set(eligibleIds));
    }
  };

  // Handle bulk purchase
  const handleBulkPurchase = async () => {
    if (selectedChapterIds.size === 0) return;

    try {
      setIsBulkPurchasing(true);
      setBulkPurchaseError(null);

      const response = await fetch('/api/stripe/create-bulk-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chapterIds: Array.from(selectedChapterIds),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create bulk checkout session');
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      console.error('Bulk purchase error:', err);
      setBulkPurchaseError(err instanceof Error ? err.message : 'Failed to initiate bulk purchase');
    } finally {
      setIsBulkPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-busy="true">
        <div className="surface rounded-3xl p-5 sm:p-8 md:p-10 grid gap-6 md:grid-cols-[minmax(0,240px)_1fr] md:gap-10">
          <div className="mx-auto aspect-2/3 w-40 sm:w-48 md:w-full animate-pulse rounded-xl bg-bg-tertiary/70" />
          <div className="space-y-4">
            <div className="h-10 w-3/4 animate-pulse rounded-lg bg-bg-tertiary/70" />
            <div className="h-5 w-1/3 animate-pulse rounded-full bg-bg-tertiary/50" />
            <div className="h-4 w-full animate-pulse rounded-full bg-bg-tertiary/40" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-bg-tertiary/40" />
          </div>
        </div>
        <span className="sr-only">Loading book</span>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h1 className="text-4xl text-text-primary mb-3">Book not found</h1>
        <p className="text-text-secondary mb-8">The book you are looking for does not exist.</p>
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

  const freeChapters = chapters.filter((c) => c.isFree).length;
  const paidChapters = chapters.filter((c) => !c.isFree).length;
  const showBottomSelectAll = chapters.length > 10;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-text-tertiary mb-6 sm:mb-8 min-w-0">
        <Link href="/" className="shrink-0 hover:text-accent-primary-hover transition-colors">
          Home
        </Link>
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-text-secondary truncate" aria-current="page">{book.title}</span>
      </nav>

      {/* Book Header */}
      <div className="surface relative isolate overflow-hidden rounded-3xl mb-10 sm:mb-14">
        {/* Ambient backdrop drawn from the cover */}
        {book.cover && (
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <Image
              src={book.cover}
              alt=""
              fill
              className="object-cover opacity-25 blur-3xl scale-125 saturate-150"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/40 via-bg-secondary/75 to-bg-secondary" />
          </div>
        )}

        <div className="relative grid grid-cols-1 gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,240px)_1fr] md:gap-10 md:p-10">

          {/* Edit */}

          {user && (user.name || user.email) === book.author && (
            <Link
              href={`/dashboard/books/edit/${book.id}`}
              className="absolute top-4 right-4 md:top-8 md:right-8 z-10
              inline-flex min-h-10 min-w-10 items-center justify-center gap-2 px-2.5 md:px-4
              rounded-xl border border-accent-primary/55 bg-bg-primary/70 backdrop-blur-sm
              text-sm font-semibold text-accent-primary-hover
              hover:border-accent-primary hover:bg-accent-primary/15 transition-colors"
              title="Edit book"
              aria-label="Edit book"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span className="hidden md:inline">Edit</span>
            </Link>
          )}

          <div className="relative aspect-2/3 w-40 sm:w-48 md:w-full mx-auto md:mx-0 rounded-xl overflow-hidden shadow-raised ring-1 ring-amethyst-lavender/20">
            <Image
              src={book.cover}
              alt={`Cover of ${book.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 200px, 240px"
              priority
            />
          </div>
          <div className="flex flex-col justify-center min-w-0 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-3 break-words md:pr-24">
              {book.title}
            </h1>
            <p className="text-base sm:text-lg text-accent-primary-hover mb-5">
              by {book.author}
            </p>
            <p className="text-text-secondary leading-relaxed mb-6 sm:text-[1.0625rem] break-words max-w-[65ch] mx-auto md:mx-0">
              {book.description}
            </p>

            {/* Genres */}
            <SelectedValues values={book.genres ?? []} className="mb-6 justify-center md:justify-start" />

            <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-success-bg text-success border border-success/25 whitespace-nowrap">
                {freeChapters} free chapter{freeChapters !== 1 ? "s" : ""}
              </span>
              {paidChapters > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium border border-accent-buy/45 bg-accent-buy/10 text-accent-buy whitespace-nowrap">
                  {paidChapters} premium chapter{paidChapters !== 1 ? "s" : ""}
                </span>
              )}
            </div>


            {book.images && book.images.length > 0 && (
              <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
                {book.images.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={src} alt={`Book image ${i + 1}`} className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg border border-border" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chapters Section */}
      <section aria-labelledby="chapters-heading">
        <div className="flex items-end justify-between gap-4 mb-5 border-b border-border pb-4">
          <h2 id="chapters-heading" className="text-3xl text-text-primary">Chapters</h2>
          <span className="text-sm text-text-tertiary tabular-nums">
            {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
          </span>
        </div>

        {/* Purchase Summary */}
        {selectedChapterIds.size > 0 && (
          <BulkPurchaseSummary
            selectedCount={selectedChapterIds.size}
            totalCount={eligibleChapters.length}
            totalPrice={totalPrice}
            onPurchase={handleBulkPurchase}
            isPurchasing={isBulkPurchasing}
            error={bulkPurchaseError}
          />
        )}

        {/* Select All Control (Top) */}
        {eligibleChapters.length > 0 && (
          <SelectAllChaptersControl
            selectedCount={selectedChapterIds.size}
            eligibleCount={eligibleChapters.length}
            onToggle={handleSelectAllToggle}
            className="mb-4"
          />
        )}

        {chapters.length > 0 ? (
          <div className="space-y-2.5">
            {chapters.map((chapter) => (
              <ChapterListItem
                key={chapter.id}
                chapter={chapter}
                bookSlug={book.id}
                isSelected={selectedChapterIds.has(chapter.id)}
                onToggle={handleChapterToggle}
                showCheckbox={!chapter.isFree && !chapter.purchased}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-6 bg-bg-sunken/40 rounded-2xl border border-dashed border-amethyst-lavender/25">
            <p className="text-text-secondary">No chapters available yet. Check back soon.</p>
          </div>
        )}

        {/* Select All Control (Bottom) - Only show if >10 chapters */}
        {showBottomSelectAll && eligibleChapters.length > 0 && (
          <SelectAllChaptersControl
            selectedCount={selectedChapterIds.size}
            eligibleCount={eligibleChapters.length}
            onToggle={handleSelectAllToggle}
            className="mt-4"
          />
        )}
      </section>
    </div>
  );
}
