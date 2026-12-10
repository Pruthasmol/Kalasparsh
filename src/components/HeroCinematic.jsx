"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Calendar,
  FastForward,
  Play,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import LogoMark from "./LogoMark";
import { FloatingPigment } from "./MotionPrimitives";

export default function HeroCinematic({ onIntroStateChange }) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef(null);

  const [introActive, setIntroActive] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  // Sync intro state with parent (Navbar styling)
  useEffect(() => {
    onIntroStateChange?.(!introActive);
  }, [introActive, onIntroStateChange]);

  // Respect prefers-reduced-motion: skip straight to hero content
  useEffect(() => {
    if (prefersReduced) {
      setIntroActive(false);
    }
  }, [prefersReduced]);

  // Attempt autoplay and fall back gracefully if blocked
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !introActive || prefersReduced) return;

    const tryPlay = async () => {
      try {
        video.currentTime = 0;
        await video.play();
      } catch {
        // Browser blocked autoplay; smoothly reveal hero content
        setIntroActive(false);
      }
    };

    tryPlay();
  }, [introActive, prefersReduced]);

  const handleSkipIntro = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIntroActive(false);
  };

  const handleReplayIntro = () => {
    if (prefersReduced || videoUnavailable) return;
    setIntroActive(true);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      aria-label="KALASPARSH Cinematic Opening"
      className="relative min-h-[100svh] w-full overflow-hidden bg-warmwhite flex items-center"
    >
      {/* Subtle watercolor atmosphere behind hero */}
      <div className="absolute inset-0 watercolor-wash paper-grain pointer-events-none" />
      <FloatingPigment
        color="#278FDF"
        className="absolute -top-24 -left-24 h-80 w-80 opacity-20"
        duration={10}
      />
      <FloatingPigment
        color="#EF78B9"
        className="absolute top-1/3 -right-24 h-72 w-72 opacity-18"
        duration={12}
        delay={1.5}
      />
      <FloatingPigment
        color="#8B70DF"
        className="absolute -bottom-24 left-1/3 h-80 w-80 opacity-18"
        duration={11}
        delay={0.8}
      />

      {/* Cinematic Full-Screen Intro Video Layer */}
      <AnimatePresence>
        {introActive && !videoUnavailable && (
          <motion.div
            key="intro-video-layer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-30 bg-ink"
          >
            {/* Poster & smooth loading state */}
            {!videoReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-warmwhite">
                <img
                  src="/images/placeholders/hero-poster.svg"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
                  <LogoMark className="h-20 sm:h-24 w-auto" />
                  <p className="text-xs uppercase tracking-[0.28em] text-royal font-semibold">
                    Opening Exhibition...
                  </p>
                </div>
              </div>
            )}

            <video
              ref={videoRef}
              src={siteConfig.introVideoPath}
              poster="/images/placeholders/hero-poster.svg"
              autoPlay
              muted
              playsInline
              preload="auto"
              onCanPlay={() => setVideoReady(true)}
              onLoadedData={() => setVideoReady(true)}
              onEnded={() => setIntroActive(false)}
              onError={() => {
                setVideoUnavailable(true);
                setIntroActive(false);
              }}
              className={`h-full w-full object-cover transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
              aria-label="KALASPARSH cinematic logo intro video"
            />

            {/* Subtle top/bottom vignette so logo & Skip Intro stay crisp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/25"
            />

            {/* Bottom bar with subtle club badge + Skip Intro button */}
            <div className="absolute inset-x-0 bottom-6 sm:bottom-10 z-40 px-6 sm:px-10 flex items-center justify-between gap-4">
              <div className="hidden sm:flex items-center gap-3 rounded-full bg-warmwhite/15 backdrop-blur-md border border-warmwhite/20 px-4 py-2 text-warmwhite">
                <span className="h-2 w-2 rounded-full bg-watercolor animate-pulse" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  {siteConfig.clubName} · {siteConfig.tagline}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSkipIntro}
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-warmwhite/92 hover:bg-warmwhite text-ink px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-editorial transition hover:scale-[1.02] active:scale-[0.98]"
                aria-label="Skip intro video and enter website"
              >
                <span>Skip Intro</span>
                <FastForward className="h-4 w-4 text-royal" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Revealed Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            animate={!introActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Eyebrow & Tagline Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-watercolor/25 bg-warmwhite/85 backdrop-blur-sm px-4 py-1.5 shadow-sm mb-6">
              <Sparkles className="h-3.5 w-3.5 text-watercolor" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                {siteConfig.hero.eyebrow}
              </span>
              <span className="text-ink/30" aria-hidden="true">•</span>
              <span className="font-hand text-base text-purple">
                {siteConfig.tagline}
              </span>
            </div>

            {/* Large KALASPARSH Branding + Official Logo */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-5">
              <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-ink/8 p-2.5 sm:p-3 shadow-sm">
                <LogoMark className="h-14 sm:h-16 md:h-20 w-auto" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-ink/60 font-semibold">
                  Presenting
                </p>
                <p className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.12em] bg-brand-gradient bg-clip-text text-transparent">
                  {siteConfig.clubName}
                </p>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-semibold text-ink tracking-tight leading-[1.02]">
              {siteConfig.hero.headline}
            </h1>

            {/* Supporting Text */}
            <p className="mt-5 max-w-2xl text-base sm:text-lg lg:text-xl text-ink/75 leading-relaxed">
              {siteConfig.hero.supportingText}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-brand-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-warmwhite shadow-watercolor transition hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("events")}
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-warmwhite/90 hover:bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-ink shadow-sm transition hover:border-royal/40 hover:text-royal active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-purple" aria-hidden="true" />
                <span>{siteConfig.hero.secondaryCta}</span>
              </button>

              {!videoUnavailable && !prefersReduced && (
                <button
                  type="button"
                  onClick={handleReplayIntro}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ink/65 hover:text-royal transition"
                  aria-label="Replay intro video"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay Intro</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Editorial Scrapbook / Exhibition Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={
              !introActive
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 30, scale: 0.97 }
            }
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Washi Tape */}
              <div
                aria-hidden="true"
                className="washi-tape absolute -top-3 left-10 h-6 w-28 -rotate-3 rounded-sm z-20 shadow-sm"
              />

              {/* Main Exhibition Card */}
              <div className="relative rounded-[2rem] bg-white p-3 sm:p-4 shadow-editorial border border-ink/8 rotate-[1deg]">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] bg-warmwhite">
                  <img
                    src="/images/placeholders/featured-artist-artwork.svg"
                    alt="Curated digital exhibition artwork preview"
                    className="h-full w-full object-cover"
                  />
                  {/* Floating Official Logo Stamp at end-of-intro reveal */}
                  <div className="absolute top-4 right-4 rounded-2xl bg-warmwhite/92 backdrop-blur-md p-2.5 shadow-sm border border-ink/10">
                    <LogoMark className="h-10 w-auto" />
                  </div>
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-warmwhite/92 backdrop-blur-md p-4 border border-ink/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-royal">
                      Digital Exhibition Space
                    </p>
                    <p className="font-display text-xl font-semibold text-ink mt-0.5">
                      {siteConfig.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Mini Palette Note */}
              <div className="hidden sm:block absolute -bottom-6 -left-6 rounded-2xl bg-warmwhite/95 backdrop-blur-md p-4 shadow-scrapbook border border-ink/10 -rotate-3 max-w-[230px]">
                <p className="font-hand text-lg text-purple leading-tight">
                  Palette of Expression
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  {[
                    "#278FDF",
                    "#3156D9",
                    "#8B70DF",
                    "#EF78B9",
                    "#C7A5EE",
                  ].map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="h-5 w-5 rounded-full ring-2 ring-warmwhite shadow-sm"
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
