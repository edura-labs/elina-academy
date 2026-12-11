import type { ReactNode } from "react";
import AudioButton from "@/components/AudioButton";
import Typewriter from "@/components/ui/Typewriter";
import { greetings, heroHeadlines, site } from "@/lib/content";

type BubbleProps = {
  children: ReactNode;
  className: string;
  order: number;
  floatSeconds: number;
};

// Pops in with a spring (staggered), then floats gently. Pure CSS, so the bubbles show even
// before JavaScript loads; globals.css turns the motion off for reduced motion and on touch screens.
// --intro-shift delays them until the first-visit intro has cleared (0s otherwise).
function Bubble({ children, className, order, floatSeconds }: BubbleProps) {
  return (
    <div className={`bubble-pop ${className}`} style={{ animationDelay: `calc(var(--intro-shift, 0s) + ${0.2 + order * 0.15}s)` }}>
      <div
        className="bubble-float"
        style={{ animationDuration: `${floatSeconds}s`, animationDelay: `calc(var(--intro-shift, 0s) + ${0.9 + order * 0.15}s)` }}
      >
        {children}
      </div>
    </div>
  );
}

const hausa = greetings[0];
const igbo = greetings[1];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-muted-strong">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-palm" />
            Live online classes · Hausa &amp; Igbo
          </p>

          <Typewriter
            lines={heroHeadlines}
            className="mt-6 font-display text-[44px] font-bold leading-[1.04] tracking-tight text-ink md:text-[68px]"
          />

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{site.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#plans"
              className="bouncy inline-flex min-h-[52px] items-center rounded-full bg-indigo px-7 font-semibold text-white"
            >
              See plans &amp; prices
            </a>
            <a
              href="#contact"
              className="bouncy inline-flex min-h-[52px] items-center rounded-full border-2 border-ink px-7 font-semibold text-ink"
            >
              Ask us a question
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[470px]">
          <Bubble order={0} floatSeconds={6} className="absolute left-0 top-0 w-[min(92%,350px)]">
            <div className="flex items-center gap-3 rounded-[40px_40px_40px_8px] bg-sun py-6 pl-7 pr-5 text-night shadow-[0_20px_40px_rgba(22,20,43,0.12)]">
              <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {hausa.language} · “{hausa.meaning}”
              </p>
              <p className="mt-1 font-display text-[38px] font-bold leading-none sm:text-[50px]">{hausa.word}</p>
              </div>
              <div className="shrink-0">
                <AudioButton
                  src={hausa.audio}
                  label={`Hear Mrs Samuel say ${hausa.word.replace("!", "")}`}
                  tone="dark"
                />
              </div>
            </div>
          </Bubble>

          <Bubble order={1} floatSeconds={7} className="absolute right-0 top-[170px] w-[min(92%,350px)]">
            <div className="flex items-center gap-3 rounded-[40px_40px_8px_40px] bg-palm py-6 pl-7 pr-5 text-white shadow-[0_20px_40px_rgba(22,20,43,0.12)]">
              <div className="min-w-0 flex-1">
              {/* Label on palm-deep: white small text on bg-palm alone is under 4.5:1 */}
              <p className="inline-block rounded-full bg-palm-deep px-2.5 py-0.5 text-sm font-semibold">
                {igbo.language} · “{igbo.meaning}”
              </p>
              <p className="mt-1 font-display text-[38px] font-bold leading-none sm:text-[50px]">{igbo.word}</p>
              </div>
              <div className="shrink-0">
                <AudioButton
                  src={igbo.audio}
                  label={`Hear Mrs Samuel say ${igbo.word.replace("!", "")}`}
                  tone="light"
                />
              </div>
            </div>
          </Bubble>

          <Bubble order={2} floatSeconds={5} className="absolute left-[10%] top-[330px] sm:top-[345px]">
            <p className="rounded-[24px_24px_24px_6px] bg-indigo px-6 py-3 font-display text-xl font-bold text-white">
              Hello!
            </p>
          </Bubble>

          <p className="absolute bottom-0 right-0 text-sm text-muted">Press play to hear our head teacher</p>
        </div>
      </div>
    </section>
  );
}
