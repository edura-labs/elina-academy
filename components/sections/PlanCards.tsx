"use client";

import { useState } from "react";
import { fullLevelWeeks, levels, plans, type LevelName } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

type PlanId = (typeof plans)[number]["id"];

const look: Record<PlanId, { card: string; tag: string; cta: string }> = {
  standard: { card: "bg-plan-card text-white", tag: "text-on-deep", cta: "bg-sun text-night" },
  premium: { card: "on-light bg-sun text-night", tag: "text-night", cta: "bg-night text-white" },
  prestige: { card: "on-light bg-white text-night", tag: "text-indigo", cta: "bg-indigo text-white" },
};

const floatDelay = ["0s", "-2s", "-4s"];

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

// Level switch + the three plan cards (prices change with the level).
export default function PlanCards() {
  const [level, setLevel] = useState<LevelName>("Basic");

  return (
    <>
      <div
        role="group"
        aria-label="Choose a level"
        className="mt-8 inline-flex max-w-full flex-wrap gap-1 rounded-full bg-plan-card p-1.5"
      >
        {levels.map((l) => {
          const on = l.name === level;
          return (
            <button
              key={l.name}
              type="button"
              aria-pressed={on}
              onClick={() => setLevel(l.name)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors sm:px-5 ${
                on ? "bg-white text-night" : "text-on-deep hover:text-white"
              }`}
            >
              {l.name}
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p, i) => {
          const price = p.prices[level];
          const s = look[p.id];
          return (
            <li key={p.id} className="float-slow" style={{ animationDelay: floatDelay[i] }}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className={`lift flex h-full flex-col rounded-[32px] p-7 md:p-8 ${s.card}`}>
                  <p className={`text-xs font-bold uppercase tracking-[0.12em] ${s.tag}`}>{p.tag}</p>
                  <h3 className="mt-3 font-display text-[28px] font-bold leading-tight">{p.name}</h3>
                  <p className="mt-4">
                    <span className="font-display text-[40px] font-bold leading-none">${price}</span>
                    <span className="ml-1 font-semibold"> / week</span>
                  </p>
                  <p className="mt-2 text-[15px] opacity-90">
                    or ${price * fullLevelWeeks} for all 12 weeks, paid at once
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <Check />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`/?plan=${p.id}#contact`}
                    className={`bouncy mt-8 inline-flex min-h-[52px] items-center justify-center rounded-full px-6 font-semibold ${s.cta}`}
                  >
                    Choose {p.name}
                  </a>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </>
  );
}
