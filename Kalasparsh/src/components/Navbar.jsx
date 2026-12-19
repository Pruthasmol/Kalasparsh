"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import LogoMark from "./LogoMark";

export default function Navbar({ introComplete = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  const overDarkVideo = !scrolled && !introComplete;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-warmwhite/92 backdrop-blur-md border-b border-ink/10 shadow-[0_8px_30px_rgba(25,23,39,0.06)] py-3"
          : overDarkVideo
          ? "bg-ink/20 backdrop-blur-sm py-4"
          : "bg-warmwhite/75 backdrop-blur-md border-b border-ink/5 py-3.5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        {/* Official Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-watercolor rounded-xl p-1"
          aria-label="KALASPARSH Home"
        >
          <LogoMark
            className="h-9 sm:h-11 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
            inverted={overDarkVideo}
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span
              className={`font-display text-lg font-bold tracking-[0.14em] transition-colors ${
                overDarkVideo ? "text-warmwhite" : "text-ink"
              }`}
            >
              {siteConfig.clubName}
            </span>
            <span
              className={`text-[10px] tracking-[0.2em] uppercase mt-0.5 ${
                overDarkVideo ? "text-warmwhite/75" : "text-royal/80"
              }`}
            >
              College Art Club
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1.5">
          {siteConfig.navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    overDarkVideo
                      ? isActive
                        ? "text-warmwhite"
                        : "text-warmwhite/80 hover:text-warmwhite"
                      : isActive
                      ? "text-royal"
                      : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        overDarkVideo
                          ? "bg-warmwhite/20 border border-warmwhite/25"
                          : "bg-watercolor/12 border border-watercolor/25"
                      }`}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#register"
            onClick={(e) => handleNavClick(e, "register")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-xs font-semibold text-warmwhite shadow-watercolor hover:opacity-95 active:scale-[0.98] transition"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Register
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden inline-flex items-center justify-center rounded-full p-2.5 transition ${
              overDarkVideo
                ? "text-warmwhite bg-warmwhite/15 hover:bg-warmwhite/25"
                : "text-ink bg-ink/5 hover:bg-ink/10"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-warmwhite/98 backdrop-blur-xl border-t border-ink/10 shadow-editorial"
          >
            <div className="px-5 py-5 space-y-1.5">
              {siteConfig.navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-watercolor/12 text-royal font-semibold"
                        : "text-ink/80 hover:bg-ink/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-brand-gradient"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
              <div className="pt-3">
                <a
                  href="#register"
                  onClick={(e) => handleNavClick(e, "register")}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-warmwhite shadow-watercolor"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Register for Events
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
