"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Eye, Sparkles, Quote } from "lucide-react";
import { aboutData } from "@/data/aboutData";
import { SectionHeader, SectionReveal } from "./MotionPrimitives";

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-warmwhite"
    >
      {/* Oversized editorial background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 right-0 font-display text-[8rem] sm:text-[13rem] lg:text-[16rem] font-bold tracking-tight text-watercolor/[0.05] leading-none"
      >
        STUDIO
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Narrative, Vision, Mission, Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              eyebrow={aboutData.eyebrow}
              title={aboutData.heading}
              handNote="Where colours become conversations"
            />

            <SectionReveal delay={0.1} className="space-y-4 text-ink/80 text-base sm:text-lg leading-relaxed">
              <p>{aboutData.leadParagraph}</p>
              <p className="text-ink/70 text-base">{aboutData.secondaryParagraph}</p>
            </SectionReveal>

            {/* Vision & Mission Editorial Cards */}
            <SectionReveal delay={0.16} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white/85 backdrop-blur-sm border border-watercolor/20 p-6 shadow-sm hover:shadow-editorial transition-shadow">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-watercolor/12 text-watercolor mb-4">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {aboutData.vision.title}
                </h3>
                <p className="mt-2 text-sm text-ink/75 leading-relaxed">
                  {aboutData.vision.description}
                </p>
              </div>

              <div className="rounded-3xl bg-white/85 backdrop-blur-sm border border-purple/25 p-6 shadow-sm hover:shadow-editorial transition-shadow">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-purple/12 text-purple mb-4">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {aboutData.mission.title}
                </h3>
                <p className="mt-2 text-sm text-ink/75 leading-relaxed">
                  {aboutData.mission.description}
                </p>
              </div>
            </SectionReveal>

            {/* Creative Philosophy Quote */}
            <SectionReveal
              delay={0.22}
              className="relative rounded-3xl bg-gradient-to-br from-watercolor/[0.08] via-lavender/[0.14] to-pink/[0.1] border border-ink/10 p-6 sm:p-7"
            >
              <Quote
                className="h-7 w-7 text-royal/40 mb-2"
                aria-hidden="true"
              />
              <p className="font-display italic text-xl sm:text-2xl text-ink leading-snug">
                “{aboutData.philosophy.quote}”
              </p>
              <p className="mt-3 text-sm text-ink/75">
                <strong className="font-semibold text-royal">
                  {aboutData.philosophy.title}:
                </strong>{" "}
                {aboutData.philosophy.description}
              </p>
            </SectionReveal>

            {/* Pillars */}
            <SectionReveal delay={0.26} className="flex flex-wrap gap-3">
              {aboutData.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-ink/10 px-4 py-2 text-xs font-medium text-ink shadow-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                  <span className="font-semibold">{pillar.label}</span>
                  <span className="text-ink/50">· {pillar.note}</span>
                </div>
              ))}
            </SectionReveal>
          </div>

          {/* Right Column: Overlapping Scrapbook Collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none min-h-[460px] sm:min-h-[560px] flex flex-col sm:block gap-6">
              {/* Background soft paint blob */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-8 rounded-[3rem] bg-gradient-to-tr from-watercolor/15 via-lavender/20 to-pink/15 blur-2xl"
              />

              {/* Primary Tall Scrapbook Frame */}
              <motion.figure
                whileHover={prefersReduced ? undefined : { y: -6, rotate: -0.5 }}
                transition={{ duration: 0.35 }}
                className="relative sm:w-[64%] rounded-[1.75rem] bg-white p-3 shadow-scrapbook border border-ink/10 sm:-rotate-2 z-10"
              >
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-3 left-8 h-5 w-24 rotate-2 rounded-sm z-20"
                />
                <div className="overflow-hidden rounded-[1.25rem] aspect-[5/6]">
                  <img
                    src={aboutData.collageImages[0].src}
                    alt={aboutData.collageImages[0].alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between text-xs text-ink/70">
                  <span className="font-medium">{aboutData.collageImages[0].caption}</span>
                  <span className="font-hand text-base text-royal">01</span>
                </figcaption>
              </motion.figure>

              {/* Secondary Overlapping Top-Right Frame */}
              <motion.figure
                whileHover={prefersReduced ? undefined : { y: -6, rotate: 2 }}
                transition={{ duration: 0.35 }}
                className="relative sm:absolute sm:top-6 sm:right-0 sm:w-[50%] rounded-[1.75rem] bg-white p-3 shadow-editorial border border-ink/10 sm:rotate-3 z-20"
              >
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-2.5 right-8 h-5 w-20 -rotate-3 rounded-sm z-20"
                />
                <div className="overflow-hidden rounded-[1.25rem] aspect-[6/5]">
                  <img
                    src={aboutData.collageImages[1].src}
                    alt={aboutData.collageImages[1].alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-ink/75">
                  {aboutData.collageImages[1].caption}
                </figcaption>
              </motion.figure>

              {/* Tertiary Bottom-Right Frame */}
              <motion.figure
                whileHover={prefersReduced ? undefined : { y: -6, rotate: -1 }}
                transition={{ duration: 0.35 }}
                className="relative sm:absolute sm:bottom-0 sm:right-6 sm:w-[54%] rounded-[1.75rem] bg-white p-3 shadow-scrapbook border border-ink/10 sm:-rotate-1 z-30"
              >
                <div className="overflow-hidden rounded-[1.25rem] aspect-[4/3]">
                  <img
                    src={aboutData.collageImages[2].src}
                    alt={aboutData.collageImages[2].alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="px-2 pt-2.5 pb-1 flex items-center justify-between text-xs text-ink/75">
                  <span className="font-medium">{aboutData.collageImages[2].caption}</span>
                  <span className="font-hand text-base text-pink">03</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
