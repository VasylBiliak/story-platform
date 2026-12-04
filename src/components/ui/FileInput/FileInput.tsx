"use client";

import React, { useCallback } from "react";
import { validateImage } from "@/lib/sanitize";

interface FileInputProps {
  onFileSelect: (base64: string) => void;
  accept?: string;
  maxFiles?: number;
  currentFiles?: number;
  label?: string;
  helperText?: string;
  placeholder?: string;
  className?: string;
}

export function FileInput({
  onFileSelect,
  accept = "image/png,image/jpeg,image/webp",
  maxFiles = 1,
  currentFiles = 0,
  label,
  helperText,
  placeholder = "+ Upload image",
  className = "",
}: FileInputProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      const file = files[0];
      const validation = validateImage(file);

      if (!validation.valid) {
        alert(validation.error);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        onFileSelect(reader.result as string);
      };
      reader.onerror = () => {
        alert("Failed to process image");
      };
      reader.readAsDataURL(file);
    },
    [onFileSelect]
  );

  const isDisabled = currentFiles >= maxFiles;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <p className="field-label">
          {label}
          {maxFiles > 1 && (
            <span className="text-text-tertiary ml-1 font-normal tabular-nums">
              ({currentFiles}/{maxFiles})
            </span>
          )}
        </p>
      )}
      <label
        className={`upload-zone ${isDisabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}`}
        aria-disabled={isDisabled || undefined}
      >
        <input
          type="file"
          accept={accept}
          className="sr-only"
          onChange={handleChange}
          disabled={isDisabled}
        />
        <svg className="w-5 h-5 shrink-0 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16.5v1.75A1.75 1.75 0 005.75 20h12.5A1.75 1.75 0 0020 18.25V16.5M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" />
        </svg>
        <span>{placeholder}</span>
      </label>
      {helperText && <p className="mt-1.5 text-sm text-text-tertiary">{helperText}</p>}
    </div>
  );
}
