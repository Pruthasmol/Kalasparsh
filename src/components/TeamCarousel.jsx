"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Instagram,
  Linkedin,
  Palette,
} from "lucide-react";

function SocialIcon({ platform }) {
  const lower = platform.toLowerCase();
  if (lower === "instagram") {
    return <Instagram className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (lower === "linkedin") {
    return <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <Globe className="h-3.5 w-3.5" aria-hidden="true" />;
}

/**
 * Displays a real member photograph when `member.image` is provided and valid;
 * otherwise renders an abstract watercolor + editorial initials composition
 * (never fake human portraits).
 */
function MemberVisual({ member, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasRealImage = Boolean(member.image && member.image.trim() && !imgFailed);

  useEffect(() => {
    setImgFailed(false);
  }, [member.image]);

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/3] sm:aspect-[5/6] bg-warmwhite border border-ink/8">
      {/* Decorative scrapbook tape */}
      <div
        aria-hidden="true"
        className="washi-tape absolute -top-2.5 left-6 h-5 w-20 -rotate-2 rounded-sm z-20"
      />

      {hasRealImage ? (
        <img
          src={member.image}
          alt={member.name}
          onError={() => setImgFailed(true)}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
          <img
            src={member.placeholderArt || "/images/placeholders/team-1.svg"}
            alt={`Abstract watercolor artwork for ${member.name}`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Soft translucent watercolor medallion with member initials */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
            <div
              style={{
                background: `linear-gradient(135deg, ${member.accent || "#278FDF"}, ${
                  member.secondaryAccent || "#8B70DF"
                })`,
              }}
              className="h-24 w-24 sm:h-28 sm:w-28 rounded-[1.75rem] rotate-3 shadow-watercolor flex items-center justify-center ring-4 ring-warmwhite/90"
            >
              <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-warmwhite -rotate-3">
                {member.initials || `0${index + 1}`}
              </span>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-warmwhite/92 backdrop-blur-sm border border-ink/10 px-3 py-1 text-[11px] font-medium text-ink/75 shadow-sm">
              <Palette className="h-3 w-3 text-royal" aria-hidden="true" />
              Abstract Profile Placeholder
            </span>
          </div>
        </div>
      )}

      {/* Card Index Pill */}
      <span
        style={{ backgroundColor: member.accent || "#278FDF" }}
        className="absolute top-3.5 right-3.5 z-20 inline-flex h-8 min-w-[2rem] items-center justify-center rounded-full px-2.5 text-xs font-bold text-warmwhite shadow-sm"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function TeamCarousel({ members = [] }) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [stepPx, setStepPx] = useState(0);

  const trackViewportRef = useRef(null);
  const firstCardRef = useRef(null);

  // Touch directional lock state (preserves native vertical scrolling on mobile)
  const touchState = useRef({
    startX: 0,
    startY: 0,
    mode: "idle", // idle | pending | horizontal | vertical
  });

  // Mouse drag state
  const mouseState = useRef({
    active: false,
    startX: 0,
    moved: false,
  });

  // Tracks latest drag delta immediately to avoid stale state on fast flicks
  const latestDragRef = useRef(0);

  const total = members.length;

  useEffect(() => {
    if (activeIndex >= total && total > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const measureStep = useCallback(() => {
    const cardEl = firstCardRef.current;
    if (!cardEl) return;
    const width = cardEl.getBoundingClientRect().width;
    const gap = window.innerWidth >= 640 ? 24 : 16;
    setStepPx(width + gap);
  }, []);

  useEffect(() => {
    measureStep();
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measureStep())
        : null;
    if (ro && trackViewportRef.current) {
      ro.observe(trackViewportRef.current);
    }
    window.addEventListener("resize", measureStep);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureStep);
    };
  }, [measureStep, total]);

  const goTo = useCallback(
    (index) => {
      if (total === 0) return;
      const clamped = Math.max(0, Math.min(total - 1, index));
      setActiveIndex(clamped);
    },
    [total]
  );

  const goNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1 < total ? prev + 1 : 0));
  }, [total]);

  const goPrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : total - 1));
  }, [total]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
  };

  // Touch handlers: strictly allow vertical page scroll unless swipe is clearly horizontal
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    touchState.current = {
      startX: t.clientX,
      startY: t.clientY,
      mode: "pending",
    };
  };

  const handleTouchMove = (e) => {
    if (e.touches.length !== 1) return;
    const state = touchState.current;
    if (state.mode === "vertical" || state.mode === "idle") return;

    const t = e.touches[0];
    const dx = t.clientX - state.startX;
    const dy = t.clientY - state.startY;

    if (state.mode === "pending") {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        state.mode = "vertical";
        return;
      }
      state.mode = "horizontal";
      setIsDragging(true);
    }

    if (state.mode === "horizontal") {
      // Rubber-band resistance at deck boundaries
      const atStart = activeIndex === 0 && dx > 0;
      const atEnd = activeIndex === total - 1 && dx < 0;
      const nextOffset = atStart || atEnd ? dx * 0.32 : dx;
      latestDragRef.current = nextOffset;
      setDragOffset(nextOffset);
    }
  };

  const handleTouchEnd = () => {
    const state = touchState.current;
    const dx = latestDragRef.current;
    if (state.mode === "horizontal") {
      const threshold = 48;
      if (dx < -threshold) {
        if (activeIndex < total - 1) goTo(activeIndex + 1);
      } else if (dx > threshold) {
        if (activeIndex > 0) goTo(activeIndex - 1);
      }
    }
    touchState.current.mode = "idle";
    latestDragRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  // Desktop mouse drag handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("a, button")) return;
    mouseState.current = {
      active: true,
      startX: e.clientX,
      moved: false,
    };
    latestDragRef.current = 0;
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!mouseState.current.active) return;
    const dx = e.clientX - mouseState.current.startX;
    if (Math.abs(dx) > 6) {
      mouseState.current.moved = true;
    }
    const atStart = activeIndex === 0 && dx > 0;
    const atEnd = activeIndex === total - 1 && dx < 0;
    const nextOffset = atStart || atEnd ? dx * 0.32 : dx;
    latestDragRef.current = nextOffset;
    setDragOffset(nextOffset);
  };

  const finishMouseDrag = () => {
    if (!mouseState.current.active) return;
    const dx = latestDragRef.current;
    const threshold = 55;
    if (dx < -threshold) {
      if (activeIndex < total - 1) goTo(activeIndex + 1);
    } else if (dx > threshold) {
      if (activeIndex > 0) goTo(activeIndex - 1);
    }
    mouseState.current.active = false;
    latestDragRef.current = 0;
    setIsDragging(false);
    setDragOffset(0);
  };

  if (total === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-ink/20 bg-white/80 p-12 text-center">
        <p className="font-display text-2xl text-ink">
          No team members listed yet.
        </p>
        <p className="mt-2 text-sm text-ink/65">
          Add member profiles inside{" "}
          <code className="text-royal">src/data/teamData.js</code>.
        </p>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="KALASPARSH Team Members"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-watercolor rounded-3xl"
    >
      {/* Top Bar: Counter + Arrow Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3" aria-live="polite">
          <span className="font-display text-2xl sm:text-3xl font-bold text-ink">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span className="h-[1px] w-8 bg-ink/25" aria-hidden="true" />
          <span className="text-sm font-medium text-ink/55">
            {String(total).padStart(2, "0")} Profiles
          </span>
          <span className="hidden sm:inline-block font-hand text-lg text-purple ml-2">
            Swipe or use arrows to browse
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous team member"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink shadow-sm hover:border-watercolor hover:text-royal active:scale-95 transition"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next team member"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient text-warmwhite shadow-watercolor hover:opacity-95 active:scale-95 transition"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Viewport */}
      <div
        ref={trackViewportRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finishMouseDrag}
        onMouseLeave={finishMouseDrag}
        className={`relative overflow-hidden py-3 touch-pan-y select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <motion.div
          animate={{
            x: -(activeIndex * stepPx) + dragOffset,
          }}
          transition={
            isDragging
              ? { duration: 0 }
              : prefersReduced
              ? { duration: 0.15 }
              : { type: "spring", stiffness: 260, damping: 28, mass: 0.9 }
          }
          className="flex items-stretch gap-4 sm:gap-6 will-change-transform"
        >
          {members.map((member, index) => {
            const isActive = index === activeIndex;
            const isNextPeek = index === activeIndex + 1;

            return (
              <motion.article
                key={member.id}
                ref={index === 0 ? firstCardRef : undefined}
                aria-hidden={!isActive}
                onClick={() => {
                  if (!isActive && !mouseState.current.moved) {
                    goTo(index);
                  }
                }}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: isActive ? 1 : 0.94,
                        opacity: isActive ? 1 : isNextPeek ? 0.72 : 0.48,
                      }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group shrink-0 w-[88%] sm:w-[78%] md:w-[72%] lg:w-[66%] rounded-[2rem] bg-white border p-4 sm:p-6 transition-shadow duration-300 ${
                  isActive
                    ? "border-watercolor/30 shadow-editorial"
                    : "border-ink/10 shadow-sm hover:opacity-90 cursor-pointer"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center h-full">
                  {/* Left Artistic Visual / Real Photo Slot */}
                  <div className="md:col-span-5">
                    <MemberVisual member={member} index={index} />
                  </div>

                  {/* Right Profile Information */}
                  <div className="md:col-span-7 flex flex-col justify-between h-full py-1 sm:py-2">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{
                            backgroundColor: `${member.accent || "#278FDF"}18`,
                            color: member.accent || "#3156D9",
                          }}
                          className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]"
                        >
                          {member.designation}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-ink leading-tight">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-royal/85">
                          {member.department}
                        </p>
                      </div>

                      {member.focusTag && (
                        <p className="font-hand text-xl text-purple">
                          {member.focusTag}
                        </p>
                      )}

                      <p className="text-sm sm:text-base text-ink/75 leading-relaxed pt-1">
                        {member.bio}
                      </p>
                    </div>

                    {/* Optional Social Icons */}
                    {member.socials?.length > 0 && (
                      <div className="mt-6 pt-4 border-t border-ink/8 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {member.socials.map((soc) => (
                            <a
                              key={soc.platform}
                              href={soc.href}
                              tabIndex={isActive ? 0 : -1}
                              aria-label={`${member.name} on ${soc.platform}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-warmwhite border border-ink/10 px-3.5 py-1.5 text-xs font-medium text-ink/80 hover:border-watercolor/50 hover:text-royal transition"
                            >
                              <SocialIcon platform={soc.platform} />
                              <span>{soc.platform}</span>
                            </a>
                          ))}
                        </div>

                        {isNextPeek && (
                          <span className="hidden md:inline-block text-xs font-semibold text-royal">
                            Click to view →
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Pagination Dots */}
      <div
        role="tablist"
        aria-label="Select team member slide"
        className="mt-6 flex items-center justify-center gap-2.5"
      >
        {members.map((member, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={member.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${member.name}`}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? "w-9 bg-brand-gradient shadow-watercolor"
                  : "w-2.5 bg-ink/20 hover:bg-watercolor/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
