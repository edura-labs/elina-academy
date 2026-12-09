import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/content";

const links = [
  { href: "/handbook/", label: "Handbook" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/code-of-conduct/", label: "Code of conduct" },
];

export default function Footer() {
  return (
    <footer className="bg-deep-2 text-on-deep">
      {/* Extra bottom padding keeps the footer clear of the floating contact dock. */}
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pb-28 pt-14 sm:px-8 md:flex-row md:items-end md:justify-between md:pb-14">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label={`${site.name} home`} className="w-fit rounded-lg">
            <Image src="/brand/elina-logo-dark.svg" alt="" width={319} height={112} className="h-11 w-auto" />
          </Link>
          <p className="text-sm">© 2026 {site.name}</p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center font-medium text-white hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm">
            Built by{" "}
            <a
              href="https://eduralabs.com/"
              target="_blank"
              rel="noopener"
              className="font-semibold text-on-deep underline-offset-4 hover:underline"
            >
              Eduralabs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
