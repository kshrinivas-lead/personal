import fs from "node:fs";
import path from "node:path";

/*
 * Reads a chapter's body at build time. Server-only: every page here is
 * static, so the HTML is baked into the export and the reader gets no
 * JavaScript for it.
 */

const DIR = path.join(process.cwd(), "src/content/factory-chains");

const read = (file: string) => {
  const p = path.join(DIR, file);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
};

export type Section = { id: string; num: string; title: string };

const decode = (t: string, sep = "") =>
  t
    .replace(/<[^>]+>/g, sep)
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .trim();

export function loadChapter(slug: string) {
  const body = read(`chapters/${slug}.html`);
  if (!body) throw new Error(`Missing chapter body: chapters/${slug}.html`);
  const minimap = read(`chapters/${slug}.minimap.html`);

  const sections: Section[] = [...body.matchAll(/<h2 id="([^"]+)"><span class="fc-num">([^<]+)<\/span> (.*?)<\/h2>/g)].map(
    (m) => ({ id: m[1], num: m[2], title: decode(m[3]) }),
  );

  /* Reading time from the prose and tables, not the diagrams' labels. */
  const words = decode(body.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<caption[\s\S]*?<\/caption>/g, " "), " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 230));

  return { body, minimap, sections, words, minutes };
}

export const loadFront = (name: string) => {
  const html = read(`front/${name}.html`);
  if (!html) throw new Error(`Missing front matter: front/${name}.html`);
  return html;
};
