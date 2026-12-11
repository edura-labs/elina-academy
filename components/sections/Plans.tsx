import Reveal from "@/components/ui/Reveal";
import PlanCards from "@/components/sections/PlanCards";

export default function Plans() {
  return (
    <section id="plans" className="scroll-mt-24 bg-deep py-14 text-white md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-[32px] font-bold leading-[1.1] md:text-[44px]">Plans &amp; prices</h2>
          <p className="mt-4 max-w-[46rem] leading-relaxed text-on-deep">
            Prices are per language, per week, in US dollars. Pay for all 12 weeks of a level at once and get 2
            weeks free. Naira amounts are estimates at today&apos;s rate; if you pay in Naira, your invoice uses the
            rate on the day you pay.
          </p>
        </Reveal>

        <PlanCards />

        <p className="mt-10 text-on-deep">
          Don&apos;t see a plan that fits?{" "}
          <a href="#contact" className="font-semibold text-sun underline underline-offset-4 hover:no-underline">
            Tell us what you need
          </a>
        </p>
      </div>
    </section>
  );
}
