import { facts } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Facts() {
  return (
    <section aria-label="Key facts" className="bg-cloud">
      <Reveal className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 md:py-16">
        <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-6 [&>*]:min-w-0 gap-y-10 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.big}>
              <p className="font-display text-[clamp(20px,6vw,26px)] font-bold leading-tight text-ink sm:text-[36px]">{f.big}</p>
              <p className="mt-2 text-muted">{f.small}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
