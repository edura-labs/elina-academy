"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";
import ThemeToggle from "@/components/ThemeToggle";

/** Letter roll: each character holds two stacked copies that slide up on hover/focus. */
function RollLetters({ label, baseDelay = 0 }: { label: string; baseDelay?: number }) {
  return (
    <span aria-hidden="true">
      {Array.from(label).map((c, i) => {
        const ch = c === " " ? " " : c;
        return (
          <span key={i} className="ch">
            <span style={{ transitionDelay: `${baseDelay + i * 22}ms` }}>
              <span>{ch}</span>
              <span>{ch}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Marks the nav link of the section in view (home page only). */
function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = nav.map((n) => n.href.split("#")[1]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);
  return active;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [rolled, setRolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const active = useActiveSection();

  const close = (returnFocus = false) => {
    setOpen(false);
    setRolled(false);
    if (returnFocus) menuButton.current?.focus();
  };

  // Sheet open: roll the links in (staggered via transition-delay), focus the first link,
  // close on Escape or when the window grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setRolled(true));
    });
    sheet.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setRolled(false);
        menuButton.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => {
      if (mq.matches) {
        setOpen(false);
        setRolled(false);
      }
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const isActive = (href: string) => active !== null && href.endsWith(`#${active}`);

  return (
    <header className="glass sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center gap-4 px-5 sm:px-8">
        <Link href="/" id="home-link" aria-label="Elina Academy home" className="shrink-0 rounded-lg">
          <Image
            src="/brand/elina-logo.svg"
            alt=""
            width={319}
            height={112}
            className="h-10 w-auto [[data-theme=dark]_&]:hidden"
            loading="eager"
          />
          <Image
            src="/brand/elina-logo-dark.svg"
            alt=""
            width={319}
            height={112}
            className="hidden h-10 w-auto [[data-theme=dark]_&]:block"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden min-[900px]:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={isActive(item.href) ? "true" : undefined}
                  className="roll inline-flex min-h-11 items-center rounded-full px-3 text-[15px] font-medium"
                >
                  <RollLetters label={item.label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 min-[900px]:ml-2">
          {/* Below 400px the switch moves into the menu, so the header never overflows. */}
          <ThemeToggle className="hidden min-[400px]:inline-flex" />
          <Link
            href="/#contact"
            className="bouncy hidden min-h-11 items-center rounded-full bg-indigo px-5 text-[15px] font-semibold text-white sm:inline-flex"
          >
            Enrol now
          </Link>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
            className="bouncy inline-flex size-11 items-center justify-center rounded-full border border-line text-ink min-[900px]:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
          <div
            ref={sheet}
            id="mobile-menu"
            onBlur={(e) => {
              const next = e.relatedTarget as Node | null;
              if (next && !sheet.current?.contains(next) && next !== menuButton.current) close();
            }}
            className="anim-sheet-in absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-bg shadow-[0_20px_40px_rgba(22,20,43,0.12)] min-[900px]:hidden"
          >
            <nav aria-label="Main" className="mx-auto max-w-[1200px] px-5 pb-6 pt-2 sm:px-8">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <li key={item.href} className="border-b border-line last:border-b-0">
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      aria-current={isActive(item.href) ? "true" : undefined}
                      onClick={() => close()}
                      className={`roll flex min-h-14 items-center font-display text-2xl font-medium ${rolled ? "rolled" : ""}`}
                    >
                      <RollLetters label={item.label} baseDelay={i * 70} />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="m-0 font-medium">Theme</p>
                <ThemeToggle />
              </div>
              <Link
                href="/#contact"
                onClick={() => close()}
                className="bouncy mt-5 flex min-h-12 items-center justify-center rounded-full bg-indigo px-6 font-semibold text-white"
              >
                Enrol now
              </Link>
            </nav>
          </div>
        )}
    </header>
  );
}
