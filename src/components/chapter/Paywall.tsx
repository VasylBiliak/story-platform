'use client';

import { Chapter } from '@/lib/types';
import { LockIcon } from '@/components/ui/LockIcon';
import { BookOpenIcon } from "@/components/ui/BookOpenIcon";
import { useState } from 'react';

interface PaywallProps {
  chapter: Chapter;
}

export function Paywall({ chapter }: PaywallProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chapterId: chapter.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create checkout session');
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err) {
      console.error('Purchase error:', err);
      setError(err instanceof Error ? err.message : 'Failed to initiate purchase');
    } finally {
      setIsLoading(false);
    }
  };

  // Content should be empty for non-purchased paid chapters (backend enforces this)
  // But we'll show a preview if any content exists
  const content = chapter.content || "";
  const paragraphs = content.split('\n\n').filter(p => p.trim());
  const previewParagraphs = paragraphs.slice(0, 2);
  const preview = previewParagraphs.join('\n\n');

  return (
    <div className="overflow-hidden">
      {/* Preview Content - Faded */}
      {preview && (
        <div className="relative px-5 pt-8 sm:px-10 sm:pt-12">
          <div className="reading opacity-60">
            {preview.split('\n\n').map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>
          {/* Fade gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg-secondary via-bg-secondary/80 to-transparent" />
        </div>
      )}

      {/* Paywall CTA */}
      <div className="relative px-5 pb-10 pt-8 text-center sm:px-10 sm:pb-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-accent-buy/40 bg-accent-buy/10">
          <LockIcon className="h-6 w-6 text-accent-buy" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-text-primary mb-2">
          This chapter is locked
        </h3>
        <p className="mb-6 text-text-secondary">
          Purchase this chapter to continue reading.
        </p>
        {error && (
          <div className="mx-auto mb-5 max-w-md p-3 rounded-xl border border-error/30 bg-status-error-bg text-status-error text-sm" role="alert">
            {error}
          </div>
        )}
        <button
          type="button"
          onClick={handlePurchase}
          disabled={isLoading}
          className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-3 rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action px-8 text-base font-semibold text-text-on-accent shadow-[0_14px_32px_-14px_rgb(112_56_165/0.95)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-none hover:bg-accent-strong-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
        >
          {isLoading ? (
            'Processing...'
          ) : (
            <>
              Buy for ${(chapter.finalPrice || 0).toFixed(2)}
              {!!chapter.price && !!chapter.discount && chapter.discount > 0 && (
                <span className="text-sm font-normal line-through text-amethyst-lavender/80">
                  ${chapter.price.toFixed(2)}
                </span>
              )}
            </>
          )}
        </button>
        <p className="mt-4 text-xs text-text-tertiary">
          Secure payment powered by Stripe. Instant access after purchase.
        </p>
      </div>
    </div>
  );
}
