"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/components/ui/Reveal";

type Props = {
  lines: readonly string[];
  className?: string;
};

const TYPE_MS = 55;
const HOLD_MS = 2400;
const DELETE_MS = 28;
const PAUSE_MS = 400;

type Phase = "typing" | "holding" | "deleting" | "pausing";

// Typewriter headline. The real <h1> holds only the first line (sr-only), so screen readers and
// search engines see one clean title. The animated layer sits beside it, aria-hidden, and an
// invisible copy of the longest line reserves its height.
export default function Typewriter({ lines, className }: Props) {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(lines[0]?.length ?? 0);
  // Start fully typed and holding, so the first headline is in the static HTML.
  const [phase, setPhase] = useState<Phase>("holding");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (reduce || !visible || lines.length === 0) return;
    const line = lines[index];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      t =
        count < line.length
          ? setTimeout(() => setCount((c) => c + 1), TYPE_MS)
          : setTimeout(() => setPhase("holding"), 0);
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("deleting"), HOLD_MS);
    } else if (phase === "deleting") {
      t =
        count > 0
          ? setTimeout(() => setCount((c) => c - 1), DELETE_MS)
          : setTimeout(() => setPhase("pausing"), 0);
    } else {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % lines.length);
        setPhase("typing");
      }, PAUSE_MS);
    }
    return () => clearTimeout(t);
  }, [reduce, visible, lines, index, count, phase]);

  const first = lines[0] ?? "";
  const longest = lines.reduce((a, b) => (b.length > a.length ? b : a), first);
  const shown = reduce ? first : lines[index].slice(0, count);
  const showCaret = !reduce;
  const blink = phase === "holding";

  return (
    <div className={className}>
      <h1 className="sr-only">{first}</h1>
      <span aria-hidden="true" className="grid">
        {!reduce && <span className="invisible col-start-1 row-start-1">{longest}</span>}
        <span className="col-start-1 row-start-1">
          {shown}
          {showCaret && (
            <motion.span
              className="ml-[0.04em] inline-block h-[0.9em] w-[0.08em] translate-y-[0.1em] bg-indigo"
              animate={blink ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
              transition={
                blink
                  ? { duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: "linear" }
                  : { duration: 0 }
              }
            />
          )}
        </span>
      </span>
    </div>
  );
}
