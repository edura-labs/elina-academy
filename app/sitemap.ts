import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

// Static export: prerender to /sitemap.xml at build time.
export const dynamic = "force-static";

// A fixed date (not new Date()) keeps the file static and stable between builds.
const lastModified = "2026-12-09";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/handbook/`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/privacy/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/code-of-conduct/`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
