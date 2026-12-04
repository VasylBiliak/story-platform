"use client";

import type { ChapterInput, ChapterFieldValue } from "@/lib/hooks/useBookForm";

interface ChapterPricingFieldsProps {
  chapter: ChapterInput;
  /** The first chapter is always free, so it has no free toggle */
  showFreeToggle: boolean;
  onChange: (field: keyof ChapterInput, value: ChapterFieldValue) => void;
}

export function ChapterPricingFields({ chapter, showFreeToggle, onChange }: ChapterPricingFieldsProps) {
  return (
    <>
      {showFreeToggle && (
        <label className="flex min-h-11 items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={chapter.isFree}
            onChange={(e) => {
              onChange("isFree", e.target.checked);
              // When setting isFree, also update price accordingly
              if (e.target.checked) {
                onChange("price", 0);
              }
            }}
            className="w-5 h-5 cursor-pointer"
          />
          <span className="text-sm font-medium text-text-primary">
            Free chapter
          </span>
          {chapter.isFree && (
            <span className="text-xs text-text-tertiary">Price set to 0</span>
          )}
        </label>
      )}

      {!chapter.isFree && (
        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          <div>
            <label className="field-label">
              Price (USD) *
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={chapter.price ?? ""}
              onChange={(e) => onChange("price", e.target.value)}
              className="field"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="field-label">
              Discount (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={chapter.discount ?? ""}
              onChange={(e) => onChange("discount", e.target.value)}
              disabled={chapter.isFree}
              aria-invalid={chapter.discountError ? true : undefined}
              className="field"
              placeholder="0"
            />
            {chapter.discountError && (
              <p className="text-xs text-error mt-1.5" role="alert">{chapter.discountError}</p>
            )}
          </div>
        </div>
      )}

      {chapter.price !== undefined && chapter.price !== 0 && (
        <div className="p-3 bg-bg-sunken/60 rounded-xl border border-border">
          <p className="text-sm text-text-secondary">
            Base Price:{" "}
            <span className="font-semibold text-accent-buy tabular-nums">
              ${chapter.price.toFixed(2)}
            </span>
            {!!chapter.discount && chapter.discount > 0 && (
              <>
                {" "}
                <span className="ml-2 text-text-tertiary">
                  -{chapter.discount}% discount
                </span>
              </>
            )}
            <span className="text-xs text-text-tertiary ml-2">
              (Final price calculated by backend)
            </span>
          </p>
        </div>
      )}
    </>
  );
}
