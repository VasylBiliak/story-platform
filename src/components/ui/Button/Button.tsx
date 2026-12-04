"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "danger-outline" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: React.ReactNode;
}

/**
 * Button hierarchy
 *   primary        filled Rich Purple: the one main action in a view
 *   secondary      tinted surface: supporting actions
 *   outline        lavender outline: alternative actions
 *   ghost          text only: low-emphasis actions (Cancel, Edit)
 *   danger         filled rose: confirms a destructive action
 *   danger-outline rose outline: opens a destructive flow
 */
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-strong bg-action text-text-on-accent border border-amethyst-lavender/20 shadow-[0_10px_24px_-14px_rgb(112_56_165/0.9)] hover:bg-none hover:bg-accent-strong-hover hover:shadow-[0_12px_28px_-12px_rgb(112_56_165/0.95)]",
  secondary:
    "bg-bg-tertiary/60 text-text-primary border border-border hover:bg-bg-tertiary hover:border-border-hover",
  danger:
    "bg-error-strong text-white border border-error/30 hover:bg-error-hover",
  "danger-outline":
    "border border-error/50 text-error hover:bg-error-bg hover:border-error",
  outline:
    "border border-accent-primary/55 text-accent-primary-hover hover:bg-accent-primary/10 hover:border-accent-primary",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-amethyst-royal/40",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-sm rounded-lg",
  md: "min-h-11 px-5 py-2 text-[0.9375rem] rounded-xl",
  lg: "min-h-12 px-6 py-2.5 text-base rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold text-center transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:active:translate-y-0";

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        children
      )}
    </button>
  );
}
