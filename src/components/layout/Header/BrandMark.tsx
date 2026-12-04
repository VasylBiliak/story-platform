import { useId } from "react";

/**
 * Faceted amethyst gem used as the Story Platform mark.
 * Facets use the palette tokens so the mark follows the theme.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--color-amethyst-pale)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-amethyst-lavender)" }} />
        </linearGradient>
      </defs>
      {/* Crown */}
      <path d="M9 4h14l6 8H3z" fill={`url(#${gradientId})`} />
      <path d="M9 4l3 8h8l3-8z" style={{ fill: "var(--color-amethyst-soft)" }} opacity="0.55" />
      {/* Pavilion */}
      <path d="M3 12h26L16 29z" style={{ fill: "var(--color-amethyst-rich)" }} />
      <path d="M12 12h8l-4 17z" style={{ fill: "var(--color-amethyst-soft)" }} />
      <path d="M3 12h9l4 17z" style={{ fill: "var(--color-amethyst-royal)" }} />
    </svg>
  );
}
