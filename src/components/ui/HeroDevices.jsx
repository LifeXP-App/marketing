import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PhoneFrame } from "./PhoneFrame.jsx";
import { BrowserFrame } from "./DeviceFrames.jsx";

const EASE = [0.16, 1, 0.3, 1];

/* Hero device cluster: desktop + overlapping phone.
   Click a device to bring it to the front. The devices stay put otherwise
   (no cursor parallax). */
export function HeroDevices() {
  const reduce = useReducedMotion();
  const [front, setFront] = useState("phone");

  const desktopFront = front === "desktop";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
      className="relative mx-auto w-full max-w-[340px] cursor-default sm:max-w-none"
    >
      {/* desktop */}
      <motion.button
        type="button"
        onClick={() => setFront("desktop")}
        style={{ zIndex: desktopFront ? 30 : 10 }}
        animate={{ scale: desktopFront ? 1 : 0.97 }}
        transition={{ duration: 0.4, ease: EASE }}
        aria-label="Bring the desktop view forward"
        className="relative hidden w-full cursor-default sm:block"
      >
        <BrowserFrame
          src="/screens/desktop-profile.webp"
          alt="GamiLife on the web: your growth profile with the five-aspect radar"
          priority
          width={1861}
          height={1001}
        />
      </motion.button>

      {/* phone */}
      <motion.button
        type="button"
        onClick={() => setFront("phone")}
        style={{ zIndex: desktopFront ? 20 : 30 }}
        animate={{ scale: front === "phone" ? 1 : 0.94 }}
        transition={{ duration: 0.4, ease: EASE }}
        aria-label="Bring the phone view forward"
        className="mx-auto block w-[220px] max-w-[300px] cursor-default sm:absolute sm:-bottom-10 sm:-left-6 sm:mx-0 sm:w-[150px] lg:w-[170px]"
      >
        <PhoneFrame
          src="/screens/feed-post.webp"
          alt="A GamiLife feed post showing a drawing goal with earned XP"
          priority
        />
      </motion.button>

      {/* Different periods so the two chips drift in and out of sync. */}
      <FloatChip reduce={reduce} className="-top-4 right-6 z-40 sm:right-10" color="var(--energy)" delay={0.6} period={4.6}>
        +231 XP
      </FloatChip>
      <FloatChip reduce={reduce} className="bottom-6 right-2 z-40 sm:-right-4 sm:bottom-16" color="var(--logic)" delay={0.9} period={5.5}>
        Day 179 streak
      </FloatChip>
    </motion.div>
  );
}

function FloatChip({ children, className, color, delay, reduce, period = 5 }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { duration: 0.4, delay },
        scale: { duration: 0.5, delay, ease: EASE },
        y: { duration: period, repeat: Infinity, ease: "easeInOut", delay },
      }}
      // will-change + backface-visibility: raster the chip once and move it on
      // the GPU, so the slow sub-pixel float doesn't make the text shimmer.
      className={`pointer-events-none absolute flex items-center gap-2 will-change-transform [backface-visibility:hidden] rounded-full border border-border bg-surface-2 px-3.5 py-2 text-sm font-semibold shadow-[0_12px_30px_-12px_rgb(var(--shadow-tint)/0.4)] ${className}`}
    >
      <span className="h-2 w-2 rounded-full" style={{ background: color }} aria-hidden />
      {children}
    </motion.div>
  );
}
