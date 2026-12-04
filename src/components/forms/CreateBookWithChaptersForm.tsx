"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Book, Chapter, ChapterImage } from "@/types";
import { DEFAULT_IMG } from "@/data/books";
import { getChapterImage } from "@/lib/utils/imageHelpers";
import { BOOK_GENRES, MAX_GENRES_PER_BOOK } from "@/lib/constants/genres";
import { CHAPTER_TAGS, MAX_TAGS_PER_CHAPTER } from "@/lib/constants/tags";
import { FilterDropdown } from "@/components/books/FilterDropdown";
import { SelectedValues } from "@/components/books/SelectedValues";

interface Props {
  onCreate: (book: Book, chapters: Chapter[]) => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-");
}

type ChapterInput = {
  title: string;
  content: string;
  isFree: boolean;
  tags: string[];
  images: ChapterImage[];
};

type FormState = {
  book: {
    title: string;
    description: string;
    cover: string;
    author: string;
    genres: string[];
    images: string[];
  };
  chapters: ChapterInput[];
};

const INITIAL_STATE: FormState = {
  book: {
    title: "",
    description: "",
    cover: "",
    author: "",
    genres: [],
    images: [],
  },
  chapters: [{ title: "", content: "", isFree: true, tags: [], images: [] }],
};

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_FILE_SIZE) {
      reject(new Error("File exceeds 2MB limit"));
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CreateBookWithChaptersForm({ onCreate }: Props) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const lastInputRef = useRef<HTMLInputElement | null>(null);
  const [lastAddedIndex, setLastAddedIndex] = useState<number | null>(null);

  const updateBook = (field: keyof FormState["book"], value: string | string[]) => {
    if (field === "genres") {
      setForm((prev) => ({
        ...prev,
        book: { ...prev.book, genres: value as string[] },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        book: { ...prev.book, [field]: value as string },
      }));
    }
  };

  const toggleGenre = (genre: string) => {
    const currentGenres = form.book.genres;
    if (currentGenres.includes(genre)) {
      updateBook("genres", currentGenres.filter(g => g !== genre));
    } else if (currentGenres.length < MAX_GENRES_PER_BOOK) {
      updateBook("genres", [...currentGenres, genre]);
    }
  };

  const updateChapter = (
    index: number,
    field: keyof ChapterInput,
    value: string | boolean | string[]
  ) => {
    setForm((prev) => {
      const next = [...prev.chapters];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, chapters: next };
    });
  };

  const toggleTag = (chapterIndex: number, tag: string) => {
    const currentTags = form.chapters[chapterIndex].tags;
    if (currentTags.includes(tag)) {
      updateChapter(chapterIndex, "tags", currentTags.filter(t => t !== tag));
    } else if (currentTags.length < MAX_TAGS_PER_CHAPTER) {
      updateChapter(chapterIndex, "tags", [...currentTags, tag]);
    }
  };

  const addChapter = () => {
    if (form.chapters.length >= 5) return;
    setLastAddedIndex(form.chapters.length);
    setForm((prev) => ({
      ...prev,
      chapters: [...prev.chapters, { title: "", content: "", isFree: false, tags: [], images: [] }],
    }));
  };

  useEffect(() => {
    if (lastAddedIndex !== null && lastInputRef.current) {
      lastInputRef.current.focus();
      setLastAddedIndex(null);
    }
  }, [lastAddedIndex]);

  const removeChapter = (index: number) => {
    if (form.chapters.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      chapters: prev.chapters.filter((_, i) => i !== index),
    }));
  };

  const handleBookCover = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    try {
      const base64 = await fileToBase64(file);
      setForm((prev) => ({
        ...prev,
        book: { ...prev.book, cover: base64 },
      }));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to process image");
    }
  };

  const removeBookCover = () => {
    setForm((prev) => ({
      ...prev,
      book: { ...prev.book, cover: "" },
    }));
  };

  const handleChapterImages = async (chapterIndex: number, files: FileList | null) => {
    if (!files) return;
    const chapter = form.chapters[chapterIndex];
    const remainingSlots = 3 - chapter.images.length;
    if (remainingSlots <= 0) return;
    const toProcess = Array.from(files).slice(0, remainingSlots);
    try {
      const base64s = await Promise.all(toProcess.map(fileToBase64));
      const newImages: ChapterImage[] = base64s.map((url) => ({ id: crypto.randomUUID(), url, caption: "" }));
      setForm((prev) => {
        const next = [...prev.chapters];
        next[chapterIndex] = { ...next[chapterIndex], images: [...next[chapterIndex].images, ...newImages] };
        return { ...prev, chapters: next };
      });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to process image");
    }
  };

  const removeChapterImage = (chapterIndex: number, imageIndex: number) => {
    setForm((prev) => {
      const next = [...prev.chapters];
      next[chapterIndex] = {
        ...next[chapterIndex],
        images: next[chapterIndex].images.filter((_, i) => i !== imageIndex),
      };
      return { ...prev, chapters: next };
    });
  };

  const updateChapterImageCaption = (chapterIndex: number, imageIndex: number, caption: string) => {
    setForm((prev) => {
      const next = [...prev.chapters];
      const updatedImages = [...next[chapterIndex].images];
      updatedImages[imageIndex] = { ...updatedImages[imageIndex], caption };
      next[chapterIndex] = { ...next[chapterIndex], images: updatedImages };
      return { ...prev, chapters: next };
    });
  };

  const isValid =
    form.book.title.trim().length > 0 &&
    form.book.author.trim().length > 0 &&
    form.book.cover.trim().length > 0 &&
    form.chapters.every(
      (c) => c.title.trim().length > 0 && c.content.trim().length > 0
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    const bookId = `${slugify(form.book.title)}-${Date.now()}`;

    const newBook: Book = {
      id: bookId,
      title: form.book.title.trim(),
      description: form.book.description.trim(),
      cover: form.book.cover.trim(),
      author: form.book.author.trim(),
      genres: form.book.genres,
    };

    const newChapters: Chapter[] = form.chapters.map((c, i) => ({
      id: `${bookId}-${i + 1}`,
      bookId,
      title: c.title.trim(),
      slug: slugify(c.title) || `chapter-${i + 1}`,
      content: c.content.trim(),
      isFree: i === 0 ? true : c.isFree,
      tags: c.tags,
      images: c.images.length > 0
        ? c.images.map(img => ({ ...img, caption: img.caption?.trim() || "" }))
        : undefined,
    }));

    onCreate(newBook, newChapters);
    setForm(INITIAL_STATE);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Book Section */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl text-text-primary">Book details</h3>

        <div>
          <label htmlFor="book-title" className="field-label">
            Title *
          </label>
          <input
            id="book-title"
            type="text"
            value={form.book.title}
            onChange={(e) => updateBook("title", e.target.value)}
            className="field"
            placeholder="Book title"
          />
        </div>

        <div>
          <label htmlFor="book-author" className="field-label">
            Author *
          </label>
          <input
            id="book-author"
            type="text"
            value={form.book.author}
            onChange={(e) => updateBook("author", e.target.value)}
            className="field"
            placeholder="Author name"
          />
        </div>

        <div>
          <label htmlFor="book-description" className="field-label">
            Description
          </label>
          <textarea
            id="book-description"
            value={form.book.description}
            onChange={(e) => updateBook("description", e.target.value)}
            className="field"
            placeholder="Book description"
          />
        </div>

        <div>
          <label className="field-label">
            Genres <span className="text-text-tertiary">(up to {MAX_GENRES_PER_BOOK})</span>
          </label>
          <FilterDropdown
            label="Genres"
            options={BOOK_GENRES}
            selected={form.book.genres}
            onToggle={toggleGenre}
            onClear={() => updateBook("genres", [])}
            maxSelections={MAX_GENRES_PER_BOOK}
          />
          <SelectedValues values={form.book.genres} />
          {form.book.genres.length >= MAX_GENRES_PER_BOOK && (
            <p className="mt-2 text-xs text-warning">
              Maximum number of genres reached ({MAX_GENRES_PER_BOOK}).
            </p>
          )}
        </div>

        <div>
          <label className="field-label">
            Cover Image <span className="text-text-tertiary">(1 required, 2MB max)</span>
          </label>
          {form.book.cover ? (
            <div className="relative inline-block mb-3">
              <img
                src={form.book.cover}
                alt="Book cover preview"
                className="w-28 h-40 object-cover rounded-lg border border-border shadow-card"
              />
              <button
                type="button"
                onClick={removeBookCover}
                className="absolute top-1.5 right-1.5 w-8 h-8 bg-bg-primary/85 backdrop-blur-sm border border-border text-text-secondary hover:text-error hover:border-error/50 rounded-full flex items-center justify-center text-base transition-colors"
                aria-label="Remove cover"
                title="Remove cover"
              >
                ×
              </button>
            </div>
          ) : (
            <label className="upload-zone">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleBookCover(e.target.files)}
              />
              + Upload cover image
            </label>
          )}
        </div>
      </div>

      {/* Chapters Section */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl text-text-primary">Chapters</h3>

        <AnimatePresence mode="popLayout">
          {form.chapters.map((chapter, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              // Clip only while collapsing, so the tag dropdown menu isn't cut off
              exit={{ opacity: 0, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0, overflow: "hidden" }}
              transition={{ duration: 0.2 }}
              className="p-4 sm:p-5 border border-border bg-bg-sunken/40 rounded-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-text-primary font-semibold">
                  Chapter {index + 1}
                </h4>
                {form.chapters.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeChapter(index)}
                    className="min-h-10 rounded-lg px-2 text-sm text-text-tertiary hover:bg-error-bg hover:text-error transition-colors"
                  >
                    Remove Chapter
                  </button>
                )}
              </div>

              <div>
                <label
                  htmlFor={`chapter-title-${index}`}
                  className="field-label"
                >
                  Title *
                </label>
                <input
                  id={`chapter-title-${index}`}
                  type="text"
                  ref={lastAddedIndex === index ? lastInputRef : undefined}
                  value={chapter.title}
                  onChange={(e) =>
                    updateChapter(index, "title", e.target.value)
                  }
                  className="field"
                  placeholder="Chapter title"
                />
              </div>

              <div>
                <label
                  htmlFor={`chapter-content-${index}`}
                  className="field-label"
                >
                  Content *
                </label>
                <textarea
                  id={`chapter-content-${index}`}
                  value={chapter.content}
                  onChange={(e) =>
                    updateChapter(index, "content", e.target.value)
                  }
                  className="field"
                  placeholder="Chapter content"
                />
              </div>

              <div>
                <label className="field-label">
                  Chapter Images <span className="text-text-tertiary">(up to 3)</span>
                </label>
                {chapter.images.length > 0 && (
                  <div className="grid grid-cols-2 min-[480px]:grid-cols-3 gap-3 mb-3">
                    {chapter.images.map((img, i) => (
                      <div key={i} className="space-y-2">
                        <div className="relative group">
                          <img src={getChapterImage(img.url)} alt={`Preview ${i + 1}`} className="w-full h-20 sm:h-24 object-cover rounded-lg border border-border" />
                          <button
                            type="button"
                            onClick={() => removeChapterImage(index, i)}
                            className="absolute top-1 right-1 w-7 h-7 bg-bg-primary/85 backdrop-blur-sm border border-border text-text-secondary hover:text-error hover:border-error/50 rounded-full flex items-center justify-center text-sm transition-colors"
                  aria-label="Remove image"
                            title="Remove image"
                          >
                            ×
                          </button>
                        </div>
                        <input
                          type="text"
                          value={img.caption}
                          onChange={(e) => updateChapterImageCaption(index, i, e.target.value)}
                          placeholder="Enter caption..."
                          className="field field-sm"
                        />
                      </div>
                    ))}
                  </div>
                )}
                {chapter.images.length < 3 && (
                  <label className="upload-zone">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => handleChapterImages(index, e.target.files)}
                    />
                    + Upload images (max 3, 2MB each)
                  </label>
                )}
              </div>

              <div>
                <label className="field-label">
                  Chapter {index + 1} tags <span className="text-text-tertiary">(up to {MAX_TAGS_PER_CHAPTER})</span>
                </label>
                <FilterDropdown
                  label="Tags"
                  options={CHAPTER_TAGS}
                  selected={chapter.tags}
                  onToggle={(tag) => toggleTag(index, tag)}
                  onClear={() => updateChapter(index, "tags", [])}
                  maxSelections={MAX_TAGS_PER_CHAPTER}
                />
                <SelectedValues values={chapter.tags} />               
              </div>

              {index !== 0 && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={chapter.isFree}
                    onChange={(e) =>
                      updateChapter(index, "isFree", e.target.checked)
                    }
                    className="w-5 h-5 cursor-pointer"
                  />
                  <span className="text-sm text-text-secondary">
                    Free chapter
                  </span>
                </label>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="space-y-2">
          <button
            type="button"
            onClick={addChapter}
            disabled={form.chapters.length >= 5}
            className="w-full min-h-11 px-4 py-2 border border-dashed border-border rounded-xl text-text-secondary hover:text-text-primary hover:border-accent-primary/60 hover:bg-amethyst-royal/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            + Add Chapter
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="w-full min-h-12 px-4 py-2 rounded-xl font-semibold btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Create Book
      </button>
    </form>
  );
}
