import { faqs } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <h2 id="faq-title" className="font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[44px]">
            Questions parents ask
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid items-start gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-[24px] border border-line bg-bg transition-colors open:border-transparent open:bg-cloud"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-[24px] p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[17px] font-semibold text-ink">{f.q}</h3>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180 group-open:text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="-mt-2 px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
