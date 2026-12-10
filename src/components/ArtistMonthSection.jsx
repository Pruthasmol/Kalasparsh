"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Calendar, Sparkles } from "lucide-react";
import { artistOfTheMonthData } from "@/data/artistOfTheMonthData";
import { SectionHeader, SectionReveal } from "./MotionPrimitives";

export default function ArtistMonthSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="artist-of-the-month"
      aria-labelledby="artist-month-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-br from-watercolor/[0.08] via-warmwhite to-pink/[0.08] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionHeader
            eyebrow="Chapter 06 · Monthly Spotlight"
            title="Celebrating Creative Minds."
            handNote="Updated every month in src/data/artistOfTheMonthData.js"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Large Featured Artwork Frame */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div
              aria-hidden="true"
              className="washi-tape absolute -top-3 left-10 h-6 w-28 -rotate-2 rounded-sm z-20"
            />
            <div className="rounded-[2.25rem] bg-white p-3.5 sm:p-5 shadow-editorial border border-ink/10">
              <div className="relative overflow-hidden rounded-[1.6rem] aspect-[5/6] bg-warmwhite">
                <img
                  src={artistOfTheMonthData.artworkImage}
                  alt={artistOfTheMonthData.artworkTitle}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-warmwhite/95 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-royal shadow-sm">
                  <Award className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                  Artist of the Month
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Artist Details */}
          <SectionReveal delay={0.12} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-purple/25 px-4 py-1.5 text-xs font-semibold text-purple shadow-sm">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{artistOfTheMonthData.monthYear}</span>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal mb-2">
                Featured Artwork
              </p>
              <h3 className="font-display text-3xl sm:text-5xl font-semibold text-ink leading-tight">
                {artistOfTheMonthData.artworkTitle}
              </h3>
              <p className="mt-2 text-sm font-medium text-ink/65">
                {artistOfTheMonthData.medium}
              </p>
            </div>

            <div className="rounded-3xl bg-white/90 border border-ink/10 p-6 shadow-sm space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/55">
                Created By
              </p>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                {artistOfTheMonthData.artistName}
              </p>
              <p className="text-sm font-medium text-royal">
                {artistOfTheMonthData.department}
              </p>
            </div>

            <p className="text-base sm:text-lg text-ink/80 leading-relaxed">
              {artistOfTheMonthData.artistIntroduction}
            </p>

            <div className="rounded-2xl border-l-4 border-watercolor bg-white/80 p-4 text-sm text-ink/75 flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-watercolor shrink-0 mt-0.5" aria-hidden="true" />
              <p>{artistOfTheMonthData.curatorialNote}</p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
