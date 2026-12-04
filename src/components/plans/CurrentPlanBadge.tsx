import React from "react";

export function CurrentPlanBadge() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-accent-buy/60 bg-bg-primary px-3 py-1">
      <span className="h-1.5 w-1.5 rounded-full bg-accent-buy" aria-hidden="true" />
      <span className="text-accent-buy text-xs font-semibold">
        Current plan
      </span>
    </div>
  );
}
