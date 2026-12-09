import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-start gap-6 px-5 py-24 sm:px-8 sm:py-32">
      <p className="rounded-full bg-sun px-4 py-1.5 text-sm font-semibold text-night">Error 404</p>
      <h1 className="font-display text-[34px] font-bold leading-tight sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="text-lg text-muted-strong">
        The link may be old, or the address may have a typo. Everything you need is on our home page.
      </p>
      <Link
        href="/"
        className="bouncy inline-flex min-h-12 items-center rounded-full bg-indigo px-7 font-semibold text-white"
      >
        Back to the home page
      </Link>
    </section>
  );
}
