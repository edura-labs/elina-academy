"use client";

import { useSyncExternalStore, type MouseEvent } from "react";

/** What the visitor picked. "system" follows the device setting, live (see the head script in app/layout.tsx). */
type Mode = "light" | "dark" | "system";

const EVENT = "themechange";
let memory: Mode = "system"; // used when localStorage is blocked

function readMode(): Mode {
  try {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return memory;
  }
}

function saveMode(mode: Mode) {
  memory = mode;
  try {
    if (mode === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", mode);
  } catch {
    /* storage blocked: the theme still changes for this visit */
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange); // another tab changed it
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
const getServerMode = (): Mode | null => null;

const modes: { mode: Mode; label: string; icon: React.ReactNode }[] = [
  {
    mode: "light",
    label: "Light theme",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    mode: "dark",
    label: "Dark theme",
    icon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  },
  {
    mode: "system",
    label: "Use device setting",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
];

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const current = useSyncExternalStore(subscribe, readMode, getServerMode);

  const choose = (next: Mode, e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const resolved =
      next === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : next;
    const apply = () => {
      saveMode(next);
      root.setAttribute("data-theme", resolved);
      window.dispatchEvent(new Event(EVENT));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (root.getAttribute("data-theme") === resolved || !document.startViewTransition || reduce) {
      apply();
      return;
    }

    // Telegram-style: the new theme grows in a circle from the button that was pressed.
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: "cubic-bezier(.65,0,.35,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`items-center gap-0.5 rounded-full border border-line p-[3px] ${className || "inline-flex"}`}
    >
      {modes.map(({ mode, label, icon }) => {
        const on = current === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={(e) => choose(mode, e)}
            aria-label={label}
            aria-pressed={current === null ? undefined : on}
            title={label}
            className={`inline-flex size-9 items-center justify-center rounded-full transition-colors ${
              on ? "bg-ink text-bg" : "text-muted hover:bg-cloud hover:text-ink"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {icon}
            </svg>
          </button>
        );
      })}
    </div>
  );
}
