'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Chapter = {
  id: string;
  slug: string;
  title: string;
  bookId?: string;
};

type Props = {
  chapters: Chapter[];
  currentSlug: string;
  bookId: string;
};

type PageItem = number | 'ellipsis';

function getVisiblePages(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const set = new Set<PageItem>();
  const range = 2;

  set.add(1);

  if (current > range + 2) {
    set.add('ellipsis');
  } else if (current === range + 2) {
    set.add(2);
  }

  const start = Math.max(2, current - range);
  const end = Math.min(total - 1, current + range);

  for (let i = start; i <= end; i++) {
    set.add(i);
  }

  if (current < total - range - 1) {
    set.add('ellipsis');
  } else if (current === total - range - 1) {
    set.add(total - 1);
  }

  set.add(total);

  return Array.from(set);
}

const NavButton = ({
  href,
  disabled,
  children,
}: {
  href?: string;
  disabled?: boolean;
  children: React.ReactNode;
}) => {
  const base =
    'min-h-10 min-w-10 px-3 sm:px-4 border rounded-xl inline-flex items-center justify-center gap-1.5 text-sm font-medium transition-colors';

  const styles = disabled
    ? 'border-border text-text-tertiary/50 cursor-not-allowed pointer-events-none'
    : 'border-border text-text-secondary hover:text-text-primary hover:border-accent-primary/50 hover:bg-amethyst-royal/40';

  if (disabled || !href) {
    return <span className={`${base} ${styles}`} aria-disabled="true">{children}</span>;
  }

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
};

export function ChapterNavigation({ chapters, currentSlug, bookId }: Props) {
  const router = useRouter();

  const bookChapters = chapters
    .filter((c) => !c.bookId || c.bookId === bookId)
    .sort((a, b) => {
      const numA = Number(a.id.split('-').pop());
      const numB = Number(b.id.split('-').pop());
      return numA - numB;
    });

  const currentIndex = bookChapters.findIndex((c) => c.slug === currentSlug);

  if (currentIndex === -1 || bookChapters.length === 0) return null;

  const currentNumber = currentIndex + 1;
  const totalChapters = bookChapters.length;

  const prevChapter = bookChapters[currentIndex - 1];
  const nextChapter = bookChapters[currentIndex + 1];

  const visiblePages = getVisiblePages(currentNumber, totalChapters);

  const handleJump = (value: number) => {
    if (!Number.isInteger(value)) return;
    if (value < 1 || value > totalChapters) return;

    const target = bookChapters[value - 1];
    if (target) {
      router.push(`/book/${bookId}/chapter/${target.slug}`);
    }
  };

  const baseLinkClass =
    'min-h-10 min-w-10 px-2 inline-flex items-center justify-center text-sm rounded-lg border border-transparent text-text-secondary tabular-nums hover:text-text-primary hover:border-border-hover hover:bg-amethyst-royal/40 transition-colors';

  const activeLinkClass =
    'min-h-10 min-w-10 px-2 inline-flex items-center justify-center text-sm rounded-lg border border-accent-primary/60 bg-accent-strong bg-action text-text-on-accent font-semibold tabular-nums';

  return (
    <nav className="my-4 rounded-2xl border border-border bg-bg-secondary/70 p-2.5 sm:p-3" aria-label="Chapter navigation">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div>
          <NavButton
            href={`/book/${bookId}/chapter/${prevChapter?.slug}`}
            disabled={!prevChapter}
          >
            <span aria-hidden="true">←</span>
            <span className="hidden sm:inline">Previous</span>
            <span className="sr-only sm:hidden">Previous chapter</span>
          </NavButton>
        </div>

        <div className="flex min-w-0 items-center gap-1 flex-wrap justify-center">
          {visiblePages.map((item, idx) => {
            if (item === 'ellipsis') {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-0.5 text-sm text-text-tertiary select-none"
                >
                            {totalChapters > 5 && (
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="…"
              aria-label="Go to chapter number"
              className="field field-sm w-12 min-h-10 px-1 text-center"
              onChange={(e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const value = Number((e.target as HTMLInputElement).value);
                  handleJump(value);
                  (e.target as HTMLInputElement).value = '';
                }
              }}
            />
          )}
                </span>
              );
            }

            const chapter = bookChapters[item - 1];
            const isCurrent = item === currentNumber;

            return (
              <Link
                key={chapter.slug}
                href={`/book/${bookId}/chapter/${chapter.slug}`}
                className={isCurrent ? activeLinkClass : baseLinkClass}
                aria-current={isCurrent ? 'page' : undefined}
                title={chapter.title}
              >
                {item}
              </Link>
            );
          })}


        </div>

        <div>
          <NavButton
            href={`/book/${bookId}/chapter/${nextChapter?.slug}`}
            disabled={!nextChapter}
          >
            <span className="hidden sm:inline">Next</span>
            <span className="sr-only sm:hidden">Next chapter</span>
            <span aria-hidden="true">→</span>
          </NavButton>
        </div>
      </div>
    </nav>
  );
}

export default ChapterNavigation;