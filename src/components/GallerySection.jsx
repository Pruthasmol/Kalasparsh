"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Palette,
} from "lucide-react";
import { galleryCategories, galleryData } from "@/data/galleryData";
import { SectionHeader } from "./MotionPrimitives";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return galleryData;
    return galleryData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeArtwork =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const handleFilterChange = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-warmwhite overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeader
            eyebrow="Chapter 03 · Curated Exhibition"
            title="A Canvas of Endless Creativity."
            handNote="Tap any frame for a closer exhibition view"
            subtitle="An asymmetrical masonry showcase of student paintings, sketches, digital illustrations, photography, crafts, and campus moments."
          />

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter gallery artworks"
            className="flex flex-wrap gap-2"
          >
            {galleryCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-creative-accent text-warmwhite shadow-watercolor"
                      : "bg-white text-ink/75 border border-ink/10 hover:border-purple/40 hover:text-purple"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Gallery */}
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink/20 bg-white p-14 text-center">
            <Palette className="h-8 w-8 mx-auto text-watercolor mb-3" />
            <p className="font-display text-2xl text-ink">
              No artworks in “{activeCategory}” yet.
            </p>
            <p className="mt-2 text-sm text-ink/65">
              Student submissions or files added to{" "}
              <code className="text-royal">src/data/galleryData.js</code> will
              appear here.
            </p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="break-inside-avoid group relative rounded-[1.75rem] bg-white p-3 border border-ink/10 shadow-sm hover:shadow-editorial transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full overflow-hidden rounded-[1.25rem] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-watercolor"
                    aria-label={`Open artwork preview for ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                      <div className="flex justify-end">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-warmwhite/92 text-ink shadow-sm">
                          <Maximize2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="text-warmwhite">
                        <span className="inline-block rounded-full bg-watercolor/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                          {item.category}
                        </span>
                        <p className="font-display text-xl font-semibold leading-tight">
                          {item.title}
                        </p>
                        <p className="text-xs text-warmwhite/80 mt-0.5">
                          {item.artist}
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Exhibition Placard Footer */}
                  <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-ink/60">
                        {item.artist} · {item.category}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium text-royal bg-watercolor/10 rounded-full px-2.5 py-0.5">
                      {item.year}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeArtwork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeArtwork.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[2rem] bg-warmwhite overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close artwork lightbox"
                className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-warmwhite/95 text-ink shadow-md hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image Pane */}
              <div className="lg:col-span-8 relative bg-ink/5 flex items-center justify-center p-4 sm:p-6 max-h-[60vh] lg:max-h-[88vh]">
                <img
                  src={activeArtwork.image}
                  alt={activeArtwork.title}
                  className="max-h-full w-auto max-w-full rounded-2xl object-contain shadow-editorial"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous artwork"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-warmwhite/90 text-ink shadow-md hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next artwork"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-warmwhite/90 text-ink shadow-md hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Exhibition Placard Details */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-warmwhite border-t lg:border-t-0 lg:border-l border-ink/10 overflow-y-auto">
                <div className="space-y-4">
                  <span className="inline-block rounded-full bg-watercolor/12 px-3 py-1 text-xs font-semibold text-royal">
                    {activeArtwork.category}
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-ink leading-tight">
                    {activeArtwork.title}
                  </h3>
                  <div className="text-sm text-ink/70 space-y-1">
                    <p>
                      <strong className="text-ink">Creator:</strong>{" "}
                      {activeArtwork.artist}
                    </p>
                    <p>
                      <strong className="text-ink">Department:</strong>{" "}
                      {activeArtwork.department}
                    </p>
                    <p>
                      <strong className="text-ink">Year:</strong>{" "}
                      {activeArtwork.year}
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-ink/80 leading-relaxed pt-2 border-t border-ink/10">
                    {activeArtwork.description}
                  </p>
                </div>

                <p className="mt-6 text-xs text-ink/50">
                  Piece {lightboxIndex + 1} of {filteredItems.length} · Use arrow
                  keys to browse
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
