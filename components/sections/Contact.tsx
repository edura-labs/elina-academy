import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { mailLink, site, whatsappLink } from "@/lib/content";

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5 shrink-0",
};

const links = [
  {
    href: whatsappLink,
    label: "WhatsApp",
    value: site.whatsapp.display,
    external: true,
    icon: (
      <svg {...iconProps}>
        <path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-3.7A8.5 8.5 0 1 1 20 11.5z" />
        <path d="M9 8.5c0 3.5 2.5 6.5 6 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 8.5z" />
      </svg>
    ),
  },
  {
    href: `tel:${site.phone.tel}`,
    label: "Phone",
    value: site.phone.display,
    external: false,
    icon: (
      <svg {...iconProps}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    href: mailLink,
    label: "Email",
    value: site.email,
    external: false,
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-indigo py-14 text-white md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <Reveal>
          <h2 className="font-display text-[32px] font-bold leading-[1.1] md:text-[44px]">Start learning</h2>
          <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-on-indigo">
            Send us a message to enrol or ask a question. We reply by email or WhatsApp, usually within a day.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
                  className="bouncy inline-flex min-h-[52px] items-center gap-3 rounded-full bg-white/10 px-5 font-semibold text-white hover:bg-white/15"
                >
                  {l.icon}
                  <span>
                    <span className="sr-only">{l.label}: </span>
                    {l.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Floats like the other cards; holds still while someone is typing in it */}
        <div className="float-slow" style={{ animationDelay: "-1s" }}>
          <Reveal delay={0.1}>
            <div className="form-card rounded-[32px] bg-bg p-6 text-ink sm:p-8 md:p-10">
              {/* Suspense in case the form reads ?plan= with useSearchParams (needed for static export) */}
              <Suspense fallback={null}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
