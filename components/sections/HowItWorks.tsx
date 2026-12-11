import { steps } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

const badge = [
  "bg-indigo text-white",
  "bg-sun text-night",
  "bg-palm text-white",
  "bg-coral text-night",
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[44px]">How it works</h2>
        </Reveal>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="float-slow" style={{ animationDelay: `${i * -1.5}s` }}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="lift h-full rounded-[28px] border border-line bg-bg p-7">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-[14px_14px_14px_4px] font-display text-xl font-bold ${badge[i % badge.length]}`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
