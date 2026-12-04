"use client";

interface SelectAllChaptersControlProps {
  selectedCount: number;
  eligibleCount: number;
  onToggle: () => void;
  className?: string;
}

export function SelectAllChaptersControl({
  selectedCount,
  eligibleCount,
  onToggle,
  className = "",
}: SelectAllChaptersControlProps) {
  return (
    <div className={`${className} flex flex-wrap items-center gap-x-3 gap-y-1 px-3 sm:px-4`}>
      <label className="flex min-h-11 items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={selectedCount === eligibleCount}
          onChange={onToggle}
          className="w-5 h-5 cursor-pointer"
          aria-label="Select all purchasable chapters"
        />
        <span className="text-sm font-semibold text-text-primary">Select all</span>
      </label>
      <span className="text-xs text-text-tertiary">
        {eligibleCount} premium {eligibleCount === 1 ? "chapter" : "chapters"} available
      </span>
    </div>
  );
}
