"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { scrollToWithOffset } from '@/lib/scroll';
import { useAuth } from '@/components/auth/AuthProvider';
import { BrandMark } from './BrandMark';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);

  const navItems = [
    { label: 'Library', href: '/#books' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    ...(user ? [{ label: 'Create', href: '/dashboard/books' }] : []),
  ];

  const handleNavigate = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (pathname === '/') {
        scrollToWithOffset(id);
      } else {
        router.push(href);
      }
    } else {
      router.push(href);
    }
    closeMobileMenu();
  };

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  const displayName = user ? user.name || user.email : '';
  const initial = displayName?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <>
      <motion.header
        className="sticky top-0 z-900 w-full border-b border-border bg-bg-primary/75 backdrop-blur-xl supports-backdrop-filter:bg-bg-primary/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleNavigate('/')}
            className="group flex min-h-11 items-center gap-2.5 rounded-lg pr-1 text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
            aria-label="Story Platform home"
          >
            <BrandMark className="h-7 w-7 transition-transform duration-300 group-hover:rotate-[8deg]" />
            <span className="font-display text-lg sm:text-xl tracking-[0.04em] whitespace-nowrap">
              Story Platform
            </span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navItems.map(item => {
                const active = isActive(item.href);
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavigate(item.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative min-h-10 rounded-lg px-3.5 text-[0.9375rem] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                      active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary hover:bg-amethyst-royal/30'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-amethyst-royal/55 ring-1 ring-inset ring-amethyst-lavender/20"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {!isLoading && (
              <div className="flex items-center">
                {user ? (
                  <button
                    type="button"
                    onClick={() => router.push("/profile")}
                    className={`flex min-h-11 items-center gap-2 rounded-full p-1 sm:pr-3.5 border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                      isActive('/profile')
                        ? 'border-accent-primary/60 bg-amethyst-royal/50'
                        : 'border-border hover:border-border-hover hover:bg-amethyst-royal/30'
                    }`}
                    aria-label={`View profile for ${displayName}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-strong bg-action text-sm font-semibold text-text-on-accent">
                      {initial}
                    </span>
                    <span className="hidden sm:block max-w-35 truncate text-sm font-medium text-text-secondary">
                      {displayName}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push("/auth/login")}
                    className="min-h-10 whitespace-nowrap rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action px-3 sm:px-4 text-sm font-semibold text-text-on-accent transition-colors hover:bg-none hover:bg-accent-strong-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
                  >
                    Log in
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.25 rounded-lg md:hidden text-text-primary hover:bg-amethyst-royal/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-3.5 self-center translate-x-0.75 rounded-full bg-current" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-1500 flex flex-col bg-bg-primary md:hidden"
            style={{ backgroundImage: 'var(--gradient-app)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
              <span className="flex items-center gap-2.5 text-text-primary">
                <BrandMark className="h-7 w-7" />
                <span className="font-display text-lg tracking-[0.04em]">Story Platform</span>
              </span>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-text-primary hover:bg-amethyst-royal/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                aria-label="Close menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:px-6" aria-label="Mobile navigation">
              <ul className="flex flex-col">
                {navItems.map((item, index) => {
                  const active = isActive(item.href);
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 * index, ease: 'easeOut' }}
                      className="border-b border-border"
                    >
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.href)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex w-full min-h-16 items-center justify-between font-display text-3xl text-left transition-colors focus:outline-none focus-visible:text-accent-primary-hover ${
                          active ? 'text-accent-primary-hover' : 'text-text-primary hover:text-accent-primary-hover'
                        }`}
                      >
                        {item.label}
                        {active && <span className="h-2 w-2 rounded-full bg-accent-primary" aria-hidden="true" />}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              {!isLoading && (
                <div className="mt-auto pt-8">
                  {user ? (
                    <button
                      type="button"
                      onClick={() => handleNavigate('/profile')}
                      className="surface flex w-full min-h-14 items-center gap-3 rounded-2xl px-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-strong bg-action text-sm font-semibold text-text-on-accent">
                        {initial}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-text-tertiary">Signed in as</span>
                        <span className="block truncate font-medium text-text-primary">{displayName}</span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleNavigate('/auth/login')}
                      className="w-full min-h-12 rounded-xl border border-amethyst-lavender/20 bg-accent-strong bg-action font-semibold text-text-on-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    >
                      Log in or create an account
                    </button>
                  )}
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
