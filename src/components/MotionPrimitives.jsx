"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  headingId,
  eyebrow,
  title,
  subtitle,
  handNote,
  align = "left",
}) {
  const prefersReduced = useReducedMotion();
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-3xl ${alignment}`}>
      {eyebrow && (
        <motion.span
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-royal mb-3"
        >
          <span className="h-1.5 w-6 rounded-full bg-brand-gradient" aria-hidden="true" />
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        id={headingId}
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink leading-[1.05]"
      >
        {title}
      </motion.h2>

      {handNote && (
        <motion.span
          initial={prefersReduced ? false : { opacity: 0, rotate: -2 }}
          whileInView={{ opacity: 1, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="font-hand text-xl sm:text-2xl text-purple mt-2 inline-block"
        >
          {handNote}
        </motion.span>
      )}

      {subtitle && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mt-4 text-base sm:text-lg text-ink/75 leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

export function FloatingPigment({
  className = "",
  color = "#278FDF",
  duration = 9,
  delay = 0,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -14, 0],
              x: [0, 8, 0],
              scale: [1, 1.04, 1],
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      style={{ backgroundColor: color }}
      className={`pointer-events-none rounded-full blur-3xl ${className}`}
    />
  );
}
