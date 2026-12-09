"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { mailLink, planOptions, site, whatsappLink } from "@/lib/content";
import { URL_CHANGE_EVENT } from "@/components/SmoothScroll";

type Status = "idle" | "sending" | "success" | "error" | "nokey";

const planFromId: Record<string, string> = {
  standard: "Standard (group)",
  premium: "Premium (group + materials)",
  prestige: "Prestige (private 1:1)",
};

const languageChoices = [
  { value: "Hausa", label: "Hausa" },
  { value: "Igbo", label: "Igbo" },
  { value: "Waitlist: Yoruba, French, German or Chinese", label: "Waitlist: Yoruba, French, German or Chinese" },
];

const field =
  "min-h-12 w-full rounded-[14px] border border-field bg-bg px-4 py-3 text-base text-ink placeholder:text-muted";
const labelCls = "mb-1.5 block text-sm font-semibold text-ink";

function Alternatives() {
  return (
    <>
      email us at{" "}
      <a href={mailLink} className="font-semibold text-accent underline underline-offset-2">
        {site.email}
      </a>{" "}
      or message us on{" "}
      <a href={whatsappLink} target="_blank" rel="noopener" className="font-semibold text-accent underline underline-offset-2">
        WhatsApp ({site.whatsapp.display})
      </a>
    </>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [languageError, setLanguageError] = useState(false);
  const planSelect = useRef<HTMLSelectElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  // Pre-select the plan from ?plan= (read directly: useSearchParams would need Suspense in a static export).
  // Re-read when an in-page link (e.g. "Choose Premium") changes the query string.
  useEffect(() => {
    const syncPlan = () => {
      const id = new URLSearchParams(window.location.search).get("plan");
      const option = id ? planFromId[id.toLowerCase()] : undefined;
      if (option && planSelect.current) planSelect.current.value = option;
    };
    syncPlan();
    window.addEventListener(URL_CHANGE_EVENT, syncPlan);
    window.addEventListener("popstate", syncPlan);
    return () => {
      window.removeEventListener(URL_CHANGE_EVENT, syncPlan);
      window.removeEventListener("popstate", syncPlan);
    };
  }, []);

  useEffect(() => {
    if (status === "success") thanks.current?.focus();
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const languages = data.getAll("language").map(String);

    if (languages.length === 0) {
      setLanguageError(true);
      form.querySelector<HTMLInputElement>('input[name="language"]')?.focus();
      return;
    }
    setLanguageError(false);

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("nokey");
      return;
    }

    setStatus("sending");
    const first = String(data.get("first_name") ?? "").trim();
    const last = String(data.get("last_name") ?? "").trim();
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: "New enquiry from the website",
          from_name: `${site.name} website`,
          name: `${first} ${last}`.trim(),
          first_name: first,
          last_name: last,
          email: data.get("email"),
          phone: data.get("phone"),
          languages: languages.join(", "),
          plan: data.get("plan"),
          message: data.get("message"),
          consent: "Yes",
          botcheck: data.get("botcheck") ? true : "",
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
      setStatus(res.ok && json?.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="py-6">
        <h3 ref={thanks} tabIndex={-1} className="font-display text-2xl font-bold">
          Thank you!
        </h3>
        <p className="mt-3 text-muted-strong">
          Your message is on its way. We&apos;ll reply by email or WhatsApp, usually within a day.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" style={{ display: "none" }} />

      <div>
        <label htmlFor="cf-first" className={labelCls}>
          First name
        </label>
        <input id="cf-first" name="first_name" required autoComplete="given-name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-last" className={labelCls}>
          Last name
        </label>
        <input id="cf-last" name="last_name" required autoComplete="family-name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className={labelCls}>
          Email
        </label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="cf-phone" className={labelCls}>
          Phone / WhatsApp
        </label>
        <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" className={field} />
      </div>

      <fieldset
        className="sm:col-span-2"
        aria-describedby={languageError ? "cf-language-error" : undefined}
      >
        <legend className={labelCls}>Language(s)</legend>
        <div className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
          {languageChoices.map((l) => (
            <label key={l.value} className="flex min-h-11 cursor-pointer items-center gap-3 text-ink">
              <input
                type="checkbox"
                name="language"
                value={l.value}
                aria-invalid={languageError || undefined}
                onChange={() => setLanguageError(false)}
                className="size-5 shrink-0 accent-indigo"
              />
              {l.label}
            </label>
          ))}
        </div>
        {languageError && (
          <p id="cf-language-error" className="mt-1 text-sm font-semibold text-ink">
            Please choose at least one language.
          </p>
        )}
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="cf-plan" className={labelCls}>
          Plan
        </label>
        <select id="cf-plan" name="plan" ref={planSelect} defaultValue={planOptions[0]} className={`${field} cursor-pointer`}>
          {planOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={labelCls}>
          Message
        </label>
        <textarea id="cf-message" name="message" rows={4} className={`${field} min-h-32 resize-y`} />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-strong sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 accent-indigo" />
        <span>
          I agree to Elina Academy using these details to reply to me, as described in the{" "}
          <Link href="/privacy/" className="font-semibold text-accent underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="bouncy inline-flex min-h-14 w-full items-center justify-center rounded-full bg-indigo px-8 font-semibold text-white disabled:cursor-wait disabled:opacity-70 sm:w-fit"
        >
          {sending ? "Sending…" : "Send message"}
        </button>

        <div aria-live="polite" className="text-sm text-muted-strong">
          {status === "error" && (
            <p>
              Sorry, your message didn&apos;t send. Your details are still here, so please try again, or <Alternatives />.
            </p>
          )}
          {status === "nokey" && (
            <p>
              Our online form isn&apos;t switched on yet. Please <Alternatives />, and we&apos;ll get back to you soon.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
