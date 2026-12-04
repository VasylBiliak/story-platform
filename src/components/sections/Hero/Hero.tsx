"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { scrollToWithOffset } from '@/lib/scroll';
import { useAuth } from '@/components/auth/AuthProvider';

type CoverBook = { id: string; title: string; cover?: string };

// Final resting pose of each cover in the fan (back to front)
const FAN = [
  { rotate: -11, x: '-42%', y: 18 },
  { rotate: 9, x: '42%', y: 22 },
  { rotate: -1.5, x: '0%', y: 0 },
];

// Palette-drawn stand-ins shown while covers load or when the library is empty
const PLACEHOLDER_SHADES = [
  'from-amethyst-royal to-bg-sunken',
  'from-amethyst-rich to-amethyst-royal',
  'from-amethyst-soft to-amethyst-rich',
];

const Hero = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [covers, setCovers] = useState<CoverBook[]>([]);

  // The three newest books give the hero real covers from the library
  useEffect(() => {
    let cancelled = false;
    fetch('/api/books?page=1&limit=3&sort=newest', { headers: { Accept: 'application/json' } })
      .then((res) => res.json())
      .then((payload) => {
        if (cancelled || !payload?.success) return;
        const books: CoverBook[] = payload.data?.data ?? [];
        setCovers(books.filter((b) => b.cover).slice(0, 3));
      })
      .catch(() => {
        /* Decorative only: placeholders stay in place */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToBooks = () => {
    scrollToWithOffset('books');
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="bg-hero pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-site items-center gap-12 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 md:grid-cols-[1.15fr_1fr] md:gap-8 md:pb-24 lg:px-8 lg:pt-28 lg:pb-32">
        <div className="flex flex-col items-start gap-6 animate-fade-up">
          <h1 className="text-[2.5rem] leading-[1.05] text-text-primary sm:text-6xl lg:text-7xl">
            Discover stories worth staying up for
          </h1>

          <p className="max-w-[34rem] text-lg leading-relaxed text-text-secondary sm:text-xl">
            Explore our collection of captivating books. Read free chapters and unlock premium content from talented authors.
          </p>

          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={scrollToBooks}
              className="min-h-12 rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action px-7 text-base font-semibold text-text-on-accent shadow-[0_14px_32px_-14px_rgb(112_56_165/0.95)] transition-[background-color,box-shadow,transform] duration-200 hover:bg-none hover:bg-accent-strong-hover active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
            >
              Explore the library
            </button>
            <button
              type="button"
              onClick={() => router.push(user ? '/dashboard/books' : '/auth/register')}
              className="min-h-12 rounded-xl border border-accent-primary/55 px-7 text-base font-semibold text-accent-primary-hover transition-colors duration-200 hover:border-accent-primary hover:bg-accent-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            >
              {user ? 'Write a book' : 'Start writing'}
            </button>
          </div>
        </div>

        {/* Fanned stack of the newest covers */}
        <div className="relative mx-auto h-[260px] w-full max-w-[420px] sm:h-[340px] lg:h-[400px]" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/25 blur-3xl" />
          {FAN.map((pose, index) => {
            const book = covers[index];
            return (
              <div
                key={index}
                className="absolute left-1/2 top-1/2 aspect-2/3 h-[82%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  className="relative h-full w-full overflow-hidden rounded-xl ring-1 ring-amethyst-lavender/25 shadow-[0_30px_60px_-24px_rgb(8_2_18/0.95)]"
                  initial={{ rotate: 0, x: '0%', y: 0, opacity: 0 }}
                  animate={{ rotate: pose.rotate, x: pose.x, y: pose.y, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {book?.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={book.cover} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className={`flex h-full w-full flex-col justify-end bg-gradient-to-br p-4 ${PLACEHOLDER_SHADES[index]}`}>
                      <span className="mb-2 h-px w-10 bg-amethyst-lavender/50" />
                      <span className="h-2 w-3/4 rounded-full bg-amethyst-pale/25" />
                      <span className="mt-2 h-2 w-1/2 rounded-full bg-amethyst-pale/15" />
                    </div>
                  )}
                  {/* Spine highlight */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-amethyst-pale/20 to-transparent" />
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
