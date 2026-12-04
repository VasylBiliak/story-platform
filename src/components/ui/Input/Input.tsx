"use client";

import React, { forwardRef, useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  showCharacterCount?: boolean;
  maxLength?: number;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      showCharacterCount = false,
      maxLength,
      className = "",
      value,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const characterCount = typeof value === "string" ? value.length : 0;
    const hasMessage = Boolean(error || helperText);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="field-label flex items-baseline justify-between gap-2">
            <span>
              {label}
              {props.required && <span className="text-accent-primary ml-1" aria-hidden="true">*</span>}
            </span>
            {showCharacterCount && maxLength && (
              <span className="text-xs font-normal text-text-tertiary tabular-nums">
                {characterCount}/{maxLength}
              </span>
            )}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          value={value}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={`field ${className}`}
          {...props}
        />
        {error && (
          <p id={messageId} className="mt-1.5 text-sm text-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={messageId} className="mt-1.5 text-sm text-text-tertiary">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
