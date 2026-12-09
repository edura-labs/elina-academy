import { timetable } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Timetable() {
  return (
    <section id="timetable" className="scroll-mt-24 py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[44px]">Group timetable</h2>
          <p className="mt-4 max-w-[46rem] leading-relaxed text-muted">
            Each level meets twice a week for one hour. Times are West Africa Time (WAT); Basic and Intermediate have a
            Saturday class for learners abroad.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          {/* Focusable so keyboard users can scroll it sideways on narrow screens */}
          <div
            role="region"
            aria-label="Group timetable, scrolls sideways"
            tabIndex={0}
            className="overflow-x-auto rounded-[24px] border border-line"
          >
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption className="sr-only">Group class times by level, West Africa Time</caption>
              <thead className="bg-cloud">
                <tr>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold text-muted-strong">Level</th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold text-muted-strong">Hausa</th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold text-muted-strong">Igbo</th>
                </tr>
              </thead>
              <tbody>
                {timetable.map((row) => (
                  <tr key={row.level} className="border-t border-line">
                    <th scope="row" className="whitespace-nowrap px-6 py-5 font-semibold text-ink">{row.level}</th>
                    <td className="whitespace-nowrap px-6 py-5 text-muted-strong">{row.hausa}</td>
                    <td className="whitespace-nowrap px-6 py-5 text-muted-strong">{row.igbo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-6 text-muted">
            In the US or a far time zone? Prestige lets you choose your own lesson times.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
