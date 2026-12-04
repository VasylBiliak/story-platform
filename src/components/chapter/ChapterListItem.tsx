import Link from "next/link";
import { Chapter } from "@/lib/types";
import { LockIcon } from "@/components/ui/LockIcon";
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";
import { PurchasedBadge } from "./PurchasedBadge";
import { getChapterImage } from "@/lib/utils/imageHelpers";


interface ChapterListItemProps {
  chapter: Chapter;
  bookSlug: string;
  isSelected?: boolean;
  onToggle?: (chapterId: string) => void;
  showCheckbox?: boolean;
}

export function ChapterListItem({ chapter, bookSlug, isSelected = false, onToggle, showCheckbox = false }: ChapterListItemProps) {
  const firstImage = chapter.images?.[0];
  const imageUrl = getChapterImage(firstImage?.url);

  const content = (
    <>
      <div className="flex items-center gap-3 min-w-0">
        {/* Reserved checkbox column - always rendered to maintain alignment */}
        <div className="w-5 h-5 flex-shrink-0">
          {showCheckbox ? (
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggle?.(chapter.id)}
              className="w-5 h-5 cursor-pointer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Select chapter ${chapter.title}`}
            />
          ) : null}
        </div>

        <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-lg overflow-hidden border border-border bg-bg-tertiary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={firstImage?.caption || chapter.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className={`hidden sm:flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center ${
            chapter.isFree
              ? "bg-status-success-bg text-status-success"
              : chapter.purchased
                ? "bg-accent-buy/15 text-accent-buy"
                : "bg-amethyst-royal/60 text-accent-primary-hover"
          }`}
          aria-hidden="true"
        >
        {chapter.isFree ? (
          <BookOpenIcon className="w-5 h-5" />
        ) : chapter.purchased ? (
          <BookOpenIcon className="w-5 h-5" />
        ) : (
          <LockIcon className="w-5 h-5" />
        )}

        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary group-hover:text-accent-primary-hover transition-colors truncate">
            {chapter.title}
          </h3>

          {/* Tags - publicly visible */}
          {chapter.tags && chapter.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {chapter.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.6875rem] font-medium bg-amethyst-royal/45 text-text-secondary border border-border whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {chapter.purchased ? (
              <PurchasedBadge />
            ) : (
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                  chapter.isFree
                    ? "bg-status-success-bg text-status-success"
                    : "bg-amethyst-royal/60 text-accent-primary-hover"
                }`}
              >
                {!chapter.isFree && <LockIcon className="w-3 h-3 sm:hidden" />}
                {chapter.isFree ? "Free" : "Locked"}
              </span>
            )}
          </div>
        </div>
      </div>

      {!chapter.isFree && !chapter.purchased && chapter.finalPrice !== undefined && (
        <div className="text-right flex-shrink-0 ml-2 sm:ml-3">
          <div className="text-base font-semibold text-accent-buy tabular-nums">
            ${chapter.finalPrice.toFixed(2)}
          </div>

          {!!chapter.discount && chapter.discount > 0 && !!chapter.price && (
            <div className="text-xs text-text-tertiary tabular-nums">
              <span className="line-through">
                ${chapter.price.toFixed(2)}
              </span>
            </div>
          )}
        </div>
      )}
    </>
  );

  const rowClass = `group flex items-center justify-between gap-2 p-3 sm:p-4 rounded-xl border transition-[border-color,background-color,box-shadow] duration-200`;

  if (showCheckbox) {
    return (
      <div
        className={`${rowClass} cursor-pointer ${
          isSelected
            ? "border-accent-primary/60 bg-accent-strong/15 shadow-[0_0_0_1px_rgb(165_109_226/0.25)]"
            : "border-border bg-bg-secondary/60 hover:border-border-hover hover:bg-bg-secondary"
        }`}
        onClick={() => onToggle?.(chapter.id)}
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      href={`/book/${bookSlug}/chapter/${chapter.slug}`}
      className={`${rowClass} border-border bg-bg-secondary/60 hover:border-accent-primary/50 hover:bg-bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary`}
    >
      {content}
    </Link>
  );
}
