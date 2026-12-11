"use client";

import { useEffect, useState } from "react";
import { fullLevelWeeks, fxFeeds, levels, plans, type LevelName } from "@/lib/content";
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

type Fx = { rate: number; date: string; at: number } | "failed" | null;
const FX_KEY = "fx-usd-ngn";
const FX_MAX_AGE = 6 * 60 * 60 * 1000; // the feed updates daily; refresh a visitor's copy every 6 hours

/** Today's USD→NGN rate: cached copy if fresh, else the feed, else its mirror. "failed" if none answer. */
function useNgnRate(): Fx {
  const [fx, setFx] = useState<Fx>(null);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const cached = JSON.parse(localStorage.getItem(FX_KEY) ?? "null");
        if (cached && Date.now() - cached.at < FX_MAX_AGE) return setFx(cached);
      } catch {
        /* no storage: fetch instead */
      }
      for (const url of fxFeeds) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          const rate = data?.usd?.ngn;
          if (typeof rate !== "number" || rate < 100 || rate > 100000) continue; // ignore nonsense
          const next = { rate, date: String(data.date ?? ""), at: Date.now() };
          try {
            localStorage.setItem(FX_KEY, JSON.stringify(next));
          } catch {
            /* storage blocked: still show it */
          }
          if (!cancelled) setFx(next);
          return;
        } catch {
          /* try the mirror */
        }
      }
      if (!cancelled) setFx("failed");
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, []);
  return fx;
}

// Weekly Naira price, rounded to the nearest ₦100; upfront = that × fullLevelWeeks, so the two always agree.
const ngnWeekly = (usd: number, rate: number) => Math.round((usd * rate) / 100) * 100;
const ngn = (n: number) => `₦${n.toLocaleString("en-NG")}`;

const feedDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

// Level switch + the three plan cards (prices change with the level), with Naira estimates.
export default function PlanCards() {
  const [level, setLevel] = useState<LevelName>("Basic");
  const fx = useNgnRate();
  const live = fx && fx !== "failed" ? fx : null;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div
          role="group"
          aria-label="Choose a level"
          className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-plan-card p-1.5"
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
        {/* Today's rate. Reserves its space while loading so nothing jumps. */}
        <p className="min-h-6 text-[15px] text-on-deep" aria-live="polite">
          {live ? (
            <>
              <span className="font-display font-semibold text-white">$1 = ₦{Math.round(live.rate).toLocaleString("en-NG")}</span>
              <span> · today&apos;s rate{feedDate(live.date) ? `, ${feedDate(live.date)}` : ""}</span>
            </>
          ) : fx === "failed" ? (
            "Paying in Naira? We confirm the amount on your invoice."
          ) : (
            <span className="opacity-0">Loading today&apos;s rate</span>
          )}
        </p>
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
                  {/* Naira estimate at today's rate; space held while it loads */}
                  <p className={`mt-2 font-display text-[15px] font-semibold opacity-90 ${fx === "failed" ? "hidden" : "min-h-6"}`}>
                    {live ? `≈ ${ngn(ngnWeekly(price, live.rate))} / week` : ""}
                  </p>
                  <p className="mt-1 text-[15px] opacity-90">
                    or ${price * fullLevelWeeks} for all 12 weeks, paid at once
                    {live ? (
                      <>
                        {" "}
                        <span className="whitespace-nowrap font-display text-[14px]">
                          (≈ {ngn(ngnWeekly(price, live.rate) * fullLevelWeeks)})
                        </span>
                      </>
                    ) : null}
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
