"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// Hydration-safe reduced-motion check: false during SSR and hydration, then the real value.
// (motion's useReducedMotion reads the media query on the first client render, which makes
// the hydrated markup differ from the server HTML for reduced-motion users.)
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

// Rises 40px and fades in once when scrolled into view.
// The static HTML is always visible (no JavaScript needed to read the page). After hydration,
// only blocks that are still below the fold switch to the hidden start state and animate in.
export default function Reveal({ children, className, delay = 0 }: Props) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const raf = requestAnimationFrame(() => {
      const el = ref.current;
      if (el && el.getBoundingClientRect().top > window.innerHeight) setAnimate(true);
    });
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  if (!animate) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
