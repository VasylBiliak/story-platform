interface BulkPurchaseSummaryProps {
  selectedCount: number;
  totalCount: number;
  totalPrice: number;
  onPurchase: () => void;
  isPurchasing: boolean;
  error: string | null;
}

export function BulkPurchaseSummary({
  selectedCount,
  totalCount,
  totalPrice,
  onPurchase,
  isPurchasing,
  error,
}: BulkPurchaseSummaryProps) {
  return (
    <div
      className="surface-selected mb-6 rounded-2xl p-4 sm:p-5"
      role="region"
      aria-label="Selected chapters"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-6 sm:justify-start">
          <div className="text-sm text-text-secondary">
            Selected{" "}
            <span className="font-semibold text-text-primary tabular-nums">{selectedCount}</span>
            {" "}of {totalCount} chapters
          </div>
          <div className="text-sm text-text-secondary">
            Total{" "}
            <span className="text-lg font-semibold text-text-primary tabular-nums">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onPurchase}
          disabled={isPurchasing}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action px-6 font-semibold text-text-on-accent shadow-[0_12px_28px_-14px_rgb(112_56_165/0.95)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-none hover:bg-accent-strong-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
        >
          {isPurchasing ? (
            'Processing...'
          ) : (
            <>Buy selected (${totalPrice.toFixed(2)})</>
          )}
        </button>
      </div>

      {error && (
        <div className="mt-3 p-3 rounded-xl border border-error/30 bg-status-error-bg text-status-error text-sm" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
