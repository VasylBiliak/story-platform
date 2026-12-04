export function PurchasedBadge() {
  return (
    <span
      className="text-sm font-semibold inline-block"
      style={{
        background:
          "linear-gradient(90deg, var(--color-amethyst-soft), var(--color-amethyst-pale), var(--color-amethyst-lavender), var(--color-amethyst-pale), var(--color-amethyst-soft))",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        animation: "shimmer 3s linear infinite",
      }}
      aria-label="Purchased chapter"
    >
      Purchased
    </span>
  );
}
