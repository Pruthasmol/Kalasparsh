"use client";

import { Mail, MapPin, Phone, Clock, ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import LogoMark from "./LogoMark";

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer
      id="contact"
      aria-label="Contact and Footer"
      className="relative bg-ink text-warmwhite pt-20 pb-12 overflow-hidden"
    >
      {/* Subtle watercolor glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-10 h-64 w-64 rounded-full bg-watercolor/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-pink/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-warmwhite/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-warmwhite/95 px-3.5 py-2.5 shadow-sm">
              <LogoMark className="h-10 w-auto" />
              <span className="font-display text-xl font-bold tracking-[0.14em] text-ink">
                {siteConfig.clubName}
              </span>
            </div>

            <p className="font-display italic text-2xl text-lavender">
              “{siteConfig.tagline}”
            </p>
            <p className="text-sm text-warmwhite/70 leading-relaxed max-w-sm">
              The college art club studio & digital exhibition space. All
              college, contact, and social placeholders below can be updated in{" "}
              <code className="text-watercolor">src/data/siteConfig.js</code>.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="rounded-full border border-warmwhite/15 bg-warmwhite/5 px-3.5 py-1.5 text-xs font-medium text-warmwhite/85 hover:border-watercolor hover:text-watercolor transition"
                >
                  {social.label} · {social.handle}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-watercolor">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-warmwhite/75">
              {siteConfig.navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="hover:text-warmwhite transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#artist-of-the-month"
                  onClick={(e) => scrollToSection(e, "artist-of-the-month")}
                  className="hover:text-warmwhite transition"
                >
                  Artist of the Month
                </a>
              </li>
              <li>
                <a
                  href="#register"
                  onClick={(e) => scrollToSection(e, "register")}
                  className="hover:text-warmwhite transition"
                >
                  Event Registration
                </a>
              </li>
            </ul>
          </div>

          {/* College Information Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-purple">
              College Information
            </h3>
            <div className="space-y-3 text-sm text-warmwhite/75">
              <p className="font-semibold text-warmwhite">
                {siteConfig.collegeInfo.collegeName}
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-watercolor shrink-0 mt-0.5" />
                <span>
                  {siteConfig.collegeInfo.campusAddress}
                  <br />
                  {siteConfig.collegeInfo.cityState}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-pink shrink-0 mt-0.5" />
                <span>{siteConfig.collegeInfo.clubHours}</span>
              </p>
            </div>
          </div>

          {/* Contact Information Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-pink">
              Contact Studio
            </h3>
            <div className="space-y-3 text-sm text-warmwhite/75">
              <p className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-watercolor shrink-0 mt-0.5" />
                <span className="break-all">{siteConfig.contactInfo.email}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-purple shrink-0 mt-0.5" />
                <span>{siteConfig.contactInfo.phone}</span>
              </p>
              <p className="text-xs text-warmwhite/60 pt-1">
                {siteConfig.contactInfo.studioLocation}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warmwhite/60">
          <p>
            © {siteConfig.credits.year} {siteConfig.clubName}. All artistic
            rights belong to respective student creators.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span>
              Designed by{" "}
              <strong className="text-warmwhite/85 font-medium">
                {siteConfig.credits.designedBy}
              </strong>{" "}
              · Developed by{" "}
              <strong className="text-warmwhite/85 font-medium">
                {siteConfig.credits.developedBy}
              </strong>
            </span>
            <button
              type="button"
              onClick={(e) => scrollToSection(e, "home")}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-warmwhite/15 bg-warmwhite/5 text-warmwhite hover:bg-watercolor hover:border-watercolor transition"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
