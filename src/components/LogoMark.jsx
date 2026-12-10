"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";

/**
 * Renders the official KALASPARSH logo from /images/kalasparsh-logo.png
 * without distorting, cropping, or recolouring it.
 * Shows an unobtrusive typographic fallback only if the file is missing.
 */
export default function LogoMark({
  className = "h-10 w-auto",
  showWordmarkFallback = true,
  inverted = false,
}) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <span
        className={`inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-bold tracking-wider ${
          inverted ? "text-warmwhite" : "text-ink"
        }`}
      >
        <span
          className="h-3 w-3 rounded-full bg-brand-gradient shrink-0"
          aria-hidden="true"
        />
        {showWordmarkFallback ? siteConfig.clubName : "K"}
      </span>
    );
  }

  return (
    <img
      src={siteConfig.logoPath}
      alt="KALASPARSH Official Logo"
      onError={() => setMissing(true)}
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
}
