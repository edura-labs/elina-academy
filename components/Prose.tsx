import { marked } from "marked";

// Markdown article for the text pages. Rendered at build time: no client JS.
// Content comes from our own /content/*.md files, so the HTML is trusted.
export default function Prose({ markdown }: { markdown: string }) {
  const html = marked
    .parse(markdown, { async: false, gfm: true })
    // Wide tables scroll sideways on small screens instead of breaking the layout.
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");

  return (
    <article
      className={[
        "mx-auto max-w-[720px] px-5 py-14 text-[17px] leading-relaxed text-muted-strong sm:px-8 sm:py-20",
        "[&_h1]:mb-4 [&_h1]:font-display [&_h1]:text-[34px] [&_h1]:font-bold [&_h1]:leading-tight [&_h1]:text-ink sm:[&_h1]:text-[44px]",
        "[&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[22px] [&_h2]:font-medium [&_h2]:leading-snug [&_h2]:text-ink sm:[&_h2]:text-2xl",
        "[&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink",
        "[&_p]:my-4 [&_strong]:font-semibold [&_strong]:text-ink",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1.5 [&_li]:pl-1",
        "[&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2",
        "[&_hr]:my-10 [&_hr]:border-line",
        "[&_.table-wrap]:my-6 [&_.table-wrap]:overflow-x-auto [&_.table-wrap]:rounded-2xl [&_.table-wrap]:border [&_.table-wrap]:border-line",
        "[&_table]:w-full [&_table]:min-w-[560px] [&_table]:border-collapse [&_table]:text-[15px]",
        "[&_th]:bg-cloud [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-ink",
        "[&_td]:border-t [&_td]:border-line [&_td]:px-4 [&_td]:py-3 [&_td]:align-top",
        "[&_th+th]:border-l [&_th+th]:border-line [&_td+td]:border-l",
      ].join(" ")}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
