"use client";

import { Sparkles } from "lucide-react";
import { teamData } from "@/data/teamData";
import { SectionHeader, SectionReveal } from "./MotionPrimitives";
import TeamCarousel from "./TeamCarousel";

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-warmwhite via-lavender/[0.09] to-warmwhite overflow-hidden"
    >
      {/* Subtle decorative watercolor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 h-72 w-72 rounded-full bg-watercolor/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-24 h-72 w-72 rounded-full bg-pink/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            headingId="team-heading"
            eyebrow="Chapter 04 · Student Curators & Leads"
            title="The Minds Behind the Magic."
            handNote="Interactive profile deck — swipe through the collective"
            subtitle="Browse our club leads through an interactive horizontal card collection. Edit profiles or attach real member photos anytime in src/data/teamData.js."
          />
          <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-white border border-ink/10 px-4 py-2 text-xs font-medium text-ink/70 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-purple" aria-hidden="true" />
            <span>Abstract Placeholders · Ready for Real Photos</span>
          </div>
        </div>

        <SectionReveal delay={0.08}>
          <TeamCarousel members={teamData} />
        </SectionReveal>
      </div>
    </section>
  );
}
