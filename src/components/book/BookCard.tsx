import Image from 'next/image';
import Link from 'next/link';
import { Book } from "@/types";
import { DEFAULT_IMG } from "@/data/books";

type ExtendedBook = Book & { isLocal?: boolean };

interface BookCardProps {
  book: ExtendedBook;
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/book/${book.id}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-bg-secondary bg-(image:--gradient-surface) shadow-card transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-primary/50 hover:shadow-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary ${
        book.isLocal ? 'border-dashed border-accent-primary/50' : 'border-border'
      }`}
    >
      <div className="relative aspect-2/3 w-full overflow-hidden bg-bg-tertiary">
        <Image
          src={book.cover || DEFAULT_IMG}
          onError={(e) => (e.currentTarget.src = DEFAULT_IMG)}
          alt={`Cover of ${book.title}`}
          fill
          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            book.isLocal ? 'opacity-90' : ''
          }`}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Soft fade into the card body */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-bg-secondary/80 to-transparent" />
        {book.isLocal && (
          <span className="absolute top-2 right-2 rounded-full border border-accent-primary/60 bg-bg-primary/80 px-2.5 py-0.5 text-xs font-semibold text-accent-primary-hover backdrop-blur-sm">
            Local
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-primary-hover sm:text-lg">
          {book.title}
        </h3>
        <p className="mt-1 truncate text-sm text-text-secondary">{book.author}</p>
        {book.description && (
          <p className="mt-2 hidden text-sm leading-relaxed text-text-tertiary line-clamp-2 sm:block">
            {book.description}
          </p>
        )}
        <span className="mt-auto flex items-center pt-3 text-sm font-medium text-accent-primary">
          Read now
          <svg
            className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
