import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "motion/react";

const MAX_LEVEL = 5;

// In-page links, in page order. Sections without their own link (AI engine,
// Mastery, Social) keep the previous link highlighted.
const SECTIONS = [
  { id: "aspects", label: "Aspects" },
  { id: "how", label: "How it works" },
  { id: "science", label: "Why it works" },
  { id: "faq", label: "FAQ" },
  { id: "community", label: "Community" },
];

/* Scroll-spy: the active section is the last one whose top has passed 35% of
   the viewport. At the very bottom the last section wins, since a short final
   section may never reach that line. Returns null while in the hero. */
function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = null;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [level, setLevel] = useState(1);
  const { scrollYProgress } = useScroll();
  const active = useActiveSection();
  const reduce = useReducedMotion();

  // Underline geometry, measured from the active link (relative to the nav).
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const [bar, setBar] = useState({ left: 0, width: 0, top: 0, visible: false, jump: true });

  useLayoutEffect(() => {
    const measure = (fromResize) => {
      const el = active && linkRefs.current[active];
      setBar((prev) => {
        if (!el) return { ...prev, width: 0, visible: false, jump: true };
        const next = {
          left: el.offsetLeft,
          width: el.offsetWidth,
          top: el.offsetTop + el.offsetHeight + 2,
          visible: true,
          // Coming from nothing (or a resize): place it instantly and only
          // sweep the width in from the left. Otherwise glide between links.
          jump: !prev.visible || fromResize === true,
        };
        return next;
      });
    };
    measure(false);
    const onResize = () => measure(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(MAX_LEVEL, Math.floor(v * MAX_LEVEL) + 1);
    setLevel((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4"
    >
      <div
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full border px-3 transition-all duration-300 sm:px-4 ${
          scrolled
            ? "border-border bg-bg/70 shadow-lg shadow-black/20 backdrop-blur-xl"
            : "border-border/60 bg-bg/40 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-2.5 pl-1">
          <a href="#top" className="flex items-center gap-2 font-serif text-xl font-semibold tracking-tight">
            <img src="/logodark.png" alt="" className="h-7 w-7" />
            GamiLife
          </a>
          <span
            aria-hidden
            className="flex items-center gap-1 rounded-full border border-border bg-bg/60 px-2 py-0.5 text-[11px] font-semibold tabular-nums tracking-wide text-muted backdrop-blur-md"
          >
            <span className="text-accent">LV</span>
            <motion.span
              key={level}
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="text-text"
            >
              {level}
            </motion.span>
            <span className="text-faint">/ {MAX_LEVEL}</span>
          </span>
        </div>

        <nav ref={navRef} className="relative hidden items-center gap-8 text-sm text-muted md:flex">
          {SECTIONS.map(({ id, label }) => {
            const on = active === id;
            return (
              <a
                key={id}
                ref={(el) => (linkRefs.current[id] = el)}
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`py-1 transition-colors duration-300 hover:text-text ${on ? "text-text" : ""}`}
              >
                {label}
              </a>
            );
          })}
          {/* One underline for the whole nav: it sweeps in from the left on the
              first section, then glides between links as you scroll. */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 h-0.5 rounded-full bg-accent"
            style={{ top: bar.top }}
            initial={false}
            animate={{ x: bar.left, width: bar.width, opacity: bar.visible ? 1 : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    x: bar.jump ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 26 },
                    width: { type: "spring", stiffness: 170, damping: 26 },
                    opacity: { duration: 0.25 },
                  }
            }
          />
          <Link to="/terms-of-service" className="transition-colors hover:text-text">Terms &amp; Conditions</Link>
        </nav>

        <a
          href="https://app.gamilife.com/"
          className="rounded-full bg-text px-4 py-2 text-sm font-medium text-bg transition-transform duration-150 hover:opacity-90 active:scale-[0.97]"
        >
          <span className="hidden sm:inline">Login</span>
          <span className="sm:hidden">Login</span>
        </a>
      </div>
    </motion.header>
  );
}
