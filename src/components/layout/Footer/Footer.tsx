"use client";

import React from "react";
import Link from "next/link";
import { BrandMark } from "../Header/BrandMark";

const footerLinks = [
  { label: "Library", href: "/#books" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative mt-16 w-full border-t border-border bg-gradient-to-b from-bg-sunken/40 to-bg-sunken"
      role="contentinfo"
      aria-label="Footer"
    >
      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] md:py-16 lg:px-8">
        <div className="flex flex-col gap-4">
          <span className="flex items-center gap-2.5 text-text-primary">
            <BrandMark className="h-8 w-8" />
            <span className="font-display text-2xl tracking-[0.04em]">Story Platform</span>
          </span>
          <p className="max-w-xs text-text-secondary leading-relaxed">
            Discover stories from independent authors. Start with free chapters and unlock the rest when you are hooked.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-4 text-lg text-text-primary">Explore</h2>
          <ul className="flex flex-col gap-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center text-text-secondary transition-colors hover:text-text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-lg text-text-primary">Contact us</h2>
          <address className="not-italic">
            <a
              href="mailto:hello@storyplatform.com"
              className="link-accent inline-flex min-h-10 items-center break-all"
            >
              hello@storyplatform.com
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-site px-4 py-6 text-center text-sm text-text-tertiary sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Story Platform. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
