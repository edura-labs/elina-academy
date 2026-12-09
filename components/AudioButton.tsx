"use client";

import { useRef, useState } from "react";

// Only one clip plays at a time across the page.
let currentAudio: HTMLAudioElement | null = null;

export default function AudioButton({
  src,
  label,
  tone,
}: {
  src: string;
  label: string;
  tone: "dark" | "light";
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    if (currentAudio && currentAudio !== el) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    currentAudio = el;
    if (el.ended) el.currentTime = 0;
    el.play().catch(() => setPlaying(false));
  };

  const dark = tone === "dark";

  return (
    <span className="relative inline-flex size-[52px] shrink-0">
      {playing && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 animate-ping rounded-full ${dark ? "bg-night/30" : "bg-white/50"}`}
        />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        aria-pressed={playing}
        className={`bouncy relative inline-flex size-[52px] items-center justify-center rounded-full shadow-[0_8px_20px_rgba(22,20,43,0.18)] ${
          dark ? "bg-night text-white" : "bg-white text-palm-deep"
        }`}
      >
        {playing ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1.2" />
            <rect x="14" y="5" width="4" height="14" rx="1.2" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
            <path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L8.5 3.94A1 1 0 0 0 7 4.8Z" />
          </svg>
        )}
      </button>
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </span>
  );
}
