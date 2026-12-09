import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Prose from "@/components/Prose";

export const metadata: Metadata = {
  title: "Code of Conduct",
  description: "How we keep every Elina Academy class safe, respectful and focused on learning: for learners, parents and teachers.",
  alternates: { canonical: "/code-of-conduct/" },
};

export default function CodeOfConductPage() {
  const markdown = readFileSync(path.join(process.cwd(), "content", "code-of-conduct.md"), "utf8");
  return <Prose markdown={markdown} />;
}
