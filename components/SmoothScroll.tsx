"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

/** Height to leave for the sticky header when scrolling to a section. */
export const HEADER_OFFSET = 88;

/** Fired on window when an in-page link changes the query string (e.g. ?plan=). */
export const URL_CHANGE_EVENT = "elina:urlchange";

let lenis: Lenis | null = null;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scroll to an element (offset for the header) or to a y position. Uses Lenis when it is running. */
export function scrollToTarget(target: Element | number, { immediate = false } = {}) {
  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  if (lenis) {
    // Pass a number so Lenis doesn't add the element's scroll-margin on top of our offset.
    lenis.scrollTo(Math.max(0, top), { immediate });
    return;
  }
  window.scrollTo({
    top: Math.max(0, top),
    behavior: immediate || prefersReducedMotion() ? "instant" : "smooth",
  });
}

/** Arriving with a hash (e.g. /#plans from another page): correct for the sticky header. */
function fixHash() {
  if (!window.location.hash) return;
  const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (el) scrollToTarget(el, { immediate: true });
}

function focusTarget(el: HTMLElement) {
  if (!el.matches("a[href], button, input, select, textarea, [tabindex]")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: true });
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let cancelled = false;
    if (fine && !prefersReducedMotion()) {
      // Loaded on demand: phones and tablets never download Lenis.
      import("lenis").then(({ default: LenisClass }) => {
        if (!cancelled) lenis = new LenisClass({ autoRaf: true });
      });
    }

    // In-page anchor links: scroll with the header offset instead of jumping.
    // Capture phase, so this runs before next/link's own click handler.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;

      e.preventDefault();
      const searchChanged = url.search !== window.location.search;
      if (url.href !== window.location.href) window.history.pushState(null, "", url.href);
      if (searchChanged) window.dispatchEvent(new Event(URL_CHANGE_EVENT));
      scrollToTarget(el);
      focusTarget(el);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick, true);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // On first load and after each client-side page change.
  useEffect(() => {
    const raf = requestAnimationFrame(fixHash);
    // Fonts and images can shift the layout, so check once more when everything has loaded.
    if (document.readyState !== "complete") window.addEventListener("load", fixHash, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", fixHash);
    };
  }, [pathname]);

  return null;
}
