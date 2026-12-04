"use client";

import { ChapterImage } from "@/types";
import { INPUT_LIMITS } from "@/lib/sanitize";
import { getChapterImage } from "@/lib/utils/imageHelpers";

interface ChapterImagesFieldProps {
  images: ChapterImage[];
  maxImages: number;
  onAdd: (files: FileList | null) => void;
  onRemove: (imageIndex: number) => void;
  onCaptionChange: (imageIndex: number, caption: string) => void;
}

export function ChapterImagesField({
  images,
  maxImages,
  onAdd,
  onRemove,
  onCaptionChange,
}: ChapterImagesFieldProps) {
  return (
    <div>
      <p className="field-label">
        Chapter images <span className="font-normal text-text-tertiary tabular-nums">({images.length}/{maxImages})</span>
      </p>
      {images.length > 0 && (
        <div className="grid grid-cols-2 min-[480px]:grid-cols-3 gap-3 mb-3">
          {images.map((img, i) => (
            <div key={i} className="space-y-2">
              <div className="relative group">
                <img src={getChapterImage(img.url)} alt={`Preview ${i + 1}`} className="w-full h-20 sm:h-24 object-cover rounded-lg border border-border" />
                <button
                  type="button"
                  onClick={() => onRemove(i)}
                  className="absolute top-1 right-1 w-7 h-7 bg-bg-primary/85 backdrop-blur-sm border border-border text-text-secondary hover:text-error hover:border-error/50 rounded-full flex items-center justify-center text-sm transition-colors"
                  aria-label="Remove image"
                  title="Remove image"
                >
                  ×
                </button>
              </div>
              <input
                type="text"
                value={img.caption ?? ""}
                onChange={(e) => onCaptionChange(i, e.target.value)}
                maxLength={INPUT_LIMITS.caption}
                placeholder="Enter caption..."
                className="field field-sm"
              />
            </div>
          ))}
        </div>
      )}
      {images.length < maxImages && (
        <label className="upload-zone">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            className="sr-only"
            onChange={(e) => onAdd(e.target.files)}
          />
          <svg className="w-5 h-5 shrink-0 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16.5v1.75A1.75 1.75 0 005.75 20h12.5A1.75 1.75 0 0020 18.25V16.5M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" />
          </svg>
          <span>Upload images (max 3, 2MB each)</span>
        </label>
      )}
    </div>
  );
}
