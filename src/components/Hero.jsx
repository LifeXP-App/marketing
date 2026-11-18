import { motion, useReducedMotion } from "motion/react";
import { Sparkle, ArrowRight } from "@phosphor-icons/react";
import { HeroDevices } from "./ui/HeroDevices.jsx";

const EASE = [0.16, 1, 0.3, 1];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 sm:pt-32"
    >
      {/* soft brand wash, fixed-tint, no pure black */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            // top-right accent glow; bottom-left glow stretched across the full
            // width; plus a soft band along the bottom edge so the hero reads as
            // its own block instead of merging into the next section.
            "radial-gradient(60% 50% at 78% 18%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%), radial-gradient(120% 60% at 0% 100%, color-mix(in srgb, var(--logic) 14%, transparent), transparent 75%), linear-gradient(to bottom, transparent 55%, color-mix(in srgb, var(--logic) 6%, transparent))",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Left: copy */}
        <div className="max-w-xl">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-[13px] font-medium text-muted"
          >
            <Sparkle weight="fill" size={14} className="text-accent" />
            Built on modern habit science
          </motion.span>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="mt-5 font-serif text-[2.1rem] font-medium leading-[1.1] tracking-[-0.02em] text-text sm:text-6xl sm:leading-[1.07]"
          >
            Gamify your goals. Make your growth impossible to ignore.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
            className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            GamiLife turns real effort into XP, levels, and mastery — visible
            progress you can track, share, and be proud of.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9"
          >
            <a
              href="https://app.gamilife.com/"
              // transform-gpu keeps it on its own layer (it had one as the
              // magnetic button) so its soft shadow doesn't shimmer while the
              // floating chips animate nearby.
              className="transform-gpu rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-accent-fg shadow-[0_10px_30px_-10px_var(--accent)] transition-colors duration-300 ease-out hover:bg-accent-hover"
            >
              Try for free
            </a>
            {/* Hover: soft glow on the border and text only, colours unchanged. */}
            <a
              href="#community"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-[15px] font-medium text-text transition-[box-shadow,text-shadow] duration-700 ease-out hover:shadow-[0_0_18px_-2px_color-mix(in_srgb,var(--text)_22%,transparent),inset_0_0_10px_-2px_color-mix(in_srgb,var(--text)_14%,transparent)] hover:[text-shadow:0_0_10px_color-mix(in_srgb,var(--text)_45%,transparent)]"
            >
              Join the community
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Right: interactive device cluster (click-to-front + parallax) */}
        <HeroDevices />
      </div>
    </section>
  );
}
