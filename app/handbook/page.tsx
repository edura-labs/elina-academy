import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = {
  title: "Learner Handbook",
  description: "Everything you need to know before your first Elina Academy class: what to have ready, how lessons and assessments work, and how fees are paid.",
  alternates: { canonical: "/handbook/" },
};

export default function HandbookPage() {
  const markdown = readFileSync(path.join(process.cwd(), "content", "handbook.md"), "utf8");
  return <Prose markdown={markdown} />;
}
