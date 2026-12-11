import { comingSoon, languages, levels } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

const cardBg = { hausa: "bg-card-hausa", igbo: "bg-card-igbo" } as const;

function listJoin(items: readonly string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export default function Languages() {
  return (
    <section id="languages" className="scroll-mt-24 py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[44px]">
            Two languages today. More on the way.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {languages.map((l, i) => (
            <div key={l.name} className="float-slow" style={{ animationDelay: `${i * -3}s` }}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className={`lift h-full rounded-[32px] p-8 md:p-10 ${cardBg[l.tone]}`}>
                  <h3 className="font-display text-[34px] font-bold leading-tight text-ink">{l.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted-strong">{l.text}</p>
                  <p className="mt-6 text-sm font-semibold text-ink">{levels.map((lv) => lv.name).join(" · ")}</p>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-muted">
            Coming soon: {listJoin(comingSoon)}.{" "}
            <a href="#contact" className="font-semibold text-accent underline underline-offset-4 hover:no-underline">
              Join the waitlist
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
