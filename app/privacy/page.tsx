import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal information Elina Academy collects, why, who sees it and the choices you have.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  const markdown = readFileSync(path.join(process.cwd(), "content", "privacy.md"), "utf8");
  return <Prose markdown={markdown} />;
}
