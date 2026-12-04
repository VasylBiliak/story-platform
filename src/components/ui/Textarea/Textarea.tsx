"use client";

import React, { forwardRef, useId } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  showCharacterCount?: boolean;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      showCharacterCount = false,
      maxLength,
      className = "",
      value,
      rows = 4,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;
    const characterCount = typeof value === "string" ? value.length : 0;
    const hasMessage = Boolean(error || helperText);

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="field-label flex items-baseline justify-between gap-2">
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
        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          maxLength={maxLength}
          rows={rows}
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

Textarea.displayName = "Textarea";
