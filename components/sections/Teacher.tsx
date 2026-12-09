import Image from "next/image";
import { teacher } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";

export default function Teacher() {
  return (
    <section id="about" className="scroll-mt-24 py-14 md:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[40px] bg-cloud p-5 sm:p-8 md:grid-cols-[minmax(0,400px)_1fr] md:gap-12 md:p-12">
            <Image
              src={teacher.photo}
              alt={teacher.photoAlt}
              width={800}
              height={1200}
              sizes="(min-width: 768px) 400px, 100vw"
              className="aspect-[4/5] w-full rounded-[32px_32px_32px_8px] object-cover object-[center_25%]"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">Meet your teacher</p>
              <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.1] text-ink md:text-[44px]">
                {teacher.name}
              </h2>
              <p className="mt-2 font-semibold text-muted-strong">{teacher.role}</p>
              {teacher.bio.map((para) => (
                <p key={para.slice(0, 24)} className="mt-5 leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
