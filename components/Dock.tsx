"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { mailLink, site, whatsappLink } from "@/lib/content";
import { scrollToTarget } from "@/components/SmoothScroll";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export default function Dock() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // "Back to top" appears after about one screen of scrolling.
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu closes on Escape (focus back to the toggle) or on a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const backToTop = () => {
    scrollToTarget(0);
    document.getElementById("home-link")?.focus({ preventScroll: true });
  };

  const item =
    "bouncy flex min-h-14 items-center gap-3 rounded-2xl px-3 py-2 text-left text-ink hover:bg-cloud";
  const badge = "inline-flex size-10 shrink-0 items-center justify-center rounded-full";

  return (
    <div
      ref={root}
      className="fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      {open && (
          <div
            id="dock-menu"
            className="anim-menu-in glass w-[min(18rem,calc(100vw-2rem))] rounded-3xl border border-line p-2 shadow-[0_20px_40px_rgba(22,20,43,0.18)]"
          >
            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener"
                  onClick={() => setOpen(false)}
                  className={item}
                >
                  <span className={`${badge} bg-palm text-white`}>
                    <svg {...iconProps} className="size-5">
                      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z" />
                      <path d="M9 10c.5 2 2 3.5 4 4l1.2-1.2 2 1-.4 1.6c-3.5.2-7.2-3.5-7-7l1.6-.4 1 2L9 10Z" />
                    </svg>
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">WhatsApp</span>
                    <span className="text-sm text-muted">Fastest reply</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={mailLink} onClick={() => setOpen(false)} className={item}>
                  <span className={`${badge} bg-sun text-night`}>
                    <svg {...iconProps} className="size-5">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">Email</span>
                    <span className="text-sm text-muted break-all">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <Link href="/#contact" onClick={() => setOpen(false)} className={item}>
                  <span className={`${badge} bg-indigo text-white`}>
                    <svg {...iconProps} className="size-5">
                      <path d="M9 4h6M8 4H6a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-2" />
                      <path d="M9 11h6M9 15h4" />
                    </svg>
                  </span>
                  <span className="font-semibold">Enrolment form</span>
                </Link>
              </li>
            </ul>
          </div>
        )}

      <div className="glass flex items-center gap-1 rounded-full border border-line p-1.5 shadow-[0_12px_30px_rgba(22,20,43,0.16)]">
        {showTop && (
          <button
            type="button"
            onClick={backToTop}
            aria-label="Back to top"
            title="Back to top"
            className="bouncy inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-cloud"
          >
            <svg {...iconProps} className="size-5">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        )}
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="dock-menu"
          onClick={() => setOpen((o) => !o)}
          className="bouncy inline-flex min-h-11 items-center gap-2 rounded-full bg-indigo px-4 font-semibold text-white"
        >
          <svg {...iconProps} className="size-5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
            )}
          </svg>
          Contact us
        </button>
      </div>
    </div>
  );
}
