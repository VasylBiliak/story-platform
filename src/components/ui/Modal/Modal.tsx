"use client";

import React, { useEffect, useId } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Tailwind max-width class for the panel */
  maxWidth?: string;
}

/**
 * Shared overlay + panel used by every dialog.
 * Closes on overlay click and Escape; the panel scrolls when taller than the viewport.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = "max-w-md",
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-2000 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-bg-sunken/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`surface animate-fade-up relative w-full ${maxWidth} max-h-[90dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-5 sm:p-7 shadow-raised`}
      >
        <h2 id={titleId} className="text-2xl text-text-primary mb-2 pr-6">
          {title}
        </h2>
        {description && (
          <div className="text-text-secondary mb-6 leading-relaxed">{description}</div>
        )}
        {children}
      </div>
    </div>
  );
}
