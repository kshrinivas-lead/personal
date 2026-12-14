#!/usr/bin/env node
/**
 * One-off import of "The Factory as a System of Chains" from its A4 HTML
 * edition into web fragments. Changes structure only, never wording:
 *
 *  - removes the A4 page wrappers, running heads, page numbers, print button
 *    and fixed sizes, and rejoins tables that a page break split in two
 *  - deletes the "(p. 25)" references (each one follows a link to the same
 *    chapter, which now points at the chapter's own URL)
 *  - gives every section heading a stable id taken from its title
 *  - wraps tables in a labelled scroll region with a caption for screen readers
 *  - gives every diagram a title, a description and ids unique on the page,
 *    and writes each one out as a standalone SVG for full-size viewing
 *
 * Usage:  node scripts/factory-chains/import.mjs <book.html> [slug ...]
 *
 * After the import the fragments in src/content/factory-chains/chapters/ are
 * the source of truth. Edit them directly; do not re-run this over them.
 * A new chapter is written straight as a new fragment plus one entry in
 * src/content/factory-chains/contents.ts.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const BASE = "/work/field-notes/factory-chains";
const OUT_CHAPTERS = path.join(ROOT, "src/content/factory-chains/chapters");
const OUT_FRONT = path.join(ROOT, "src/content/factory-chains/front");
const OUT_FIGURES = path.join(ROOT, "public", BASE, "figures");
const DESCRIPTIONS = JSON.parse(
  fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), "figure-descriptions.json"), "utf8"),
);

/** Source anchor → web slug. The order is the book's chapter order. */
const SLUGS = {
  "ch-core": "production-execution",
  "ch-planning": "plan-to-produce",
  "ch-p2p": "procure-to-pay",
  "ch-inventory": "inventory-and-warehouse",
  "ch-o2c": "order-to-cash",
  "ch-quality": "quality-management",
  "ch-maintenance": "maintenance-and-tooling",
  "ch-engineering": "engineering-and-product-development",
  "ch-finance": "record-to-report",
  "ch-hr": "hr-and-payroll",
  "ch-ehs": "ehs-and-statutory-compliance",
  "ch-connect": "how-the-chains-connect",
  "ch-loops": "cross-chain-loops",
  "ch-plants": "variations-by-plant-type",
  "ch-gloss": "glossary",
};

const [, , SRC, ...ONLY] = process.argv;
if (!SRC) throw new Error("usage: import.mjs <book.html> [slug ...]");
let s = fs.readFileSync(SRC, "utf8");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", rarr: "→", larr: "←", harr: "↔", ndash: "–", mdash: "—" };
const unescape = (t) =>
  t
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&([a-z]+);/g, (m, n) => ENTITIES[n] ?? m);
const escape = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const text = (h) => unescape(h.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
export const slugify = (t) =>
  t
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[’'`]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const chapterHref = (id) => {
  if (!SLUGS[id]) throw new Error(`unknown chapter anchor #${id}`);
  return `${BASE}/${SLUGS[id]}/`;
};
const count = (re, t) => (t.match(re) || []).length;

/* ---- 1. Remove print furniture and unwrap the A4 pages ------------------ */

s = s.replace(/<div class='controls'>.*?<\/div>/s, "");
s = s.replace(/<div class='pl'>[^<]*<\/div><div class='pn'>\d+<\/div><\/div>\s*/g, "@@END@@");
s = s.replace(/<div class='page' id='([^']+)'><div class='rh'>.*?<\/span><\/div>/gs, (_, id) => `@@PAGE:${id}@@`);
if (/class='(page|rh|pn|pl)'/.test(s)) throw new Error("page furniture left behind");

/* A table that ran over a page break was printed as two tables, the second
   repeating the header row. Rejoin them. */
const before = count(/<table/g, s);
s = s.replace(
  /<\/tbody><\/table>@@END@@@@PAGE:[^@]+@@<table[^>]*>(?:<colgroup>.*?<\/colgroup>)?<thead>.*?<\/thead><tbody>/gs,
  "",
);
const rejoined = before - count(/<table/g, s);

/* ---- 2. Cut into front matter and chapters ----------------------------- */

const parts = s.split(/@@PAGE:(ch-[a-z0-9]+)@@/);
const front = parts[0].replace(/@@[^@]+@@/g, "");
const chapters = [];
for (let i = 1; i < parts.length; i += 2) {
  chapters.push({ id: parts[i], html: parts[i + 1].replace(/@@[^@]+@@/g, "").replace(/<\/body><\/html>\s*$/, "") });
}

/* ---- Helpers for diagrams ---------------------------------------------- */

function svgFacts(svg) {
  const vb = svg.match(/viewBox='([^']+)'/)[1].split(/\s+/).map(Number);
  const sizes = [...svg.matchAll(/font-size='([\d.]+)'/g)].map((m) => +m[1]);
  return { width: vb[2], height: vb[3], minFont: Math.min(...sizes) };
}

/** A plain-language description for a linear step diagram, read from its own
 *  labels. Diagrams that are not simple sequences need an entry in
 *  figure-descriptions.json instead. */
function stepsDescription(svg) {
  const items = [];
  let lastX = null;
  for (const m of svg.matchAll(/<text x='([\d.]+)'[^>]*>(.*?)<\/text>/g)) {
    const t = text(m[2]);
    /* A second line of the same box sits at the same x and does not start
       with a step number. */
    if (m[1] === lastX && items.length && !/^\d+\s/.test(t)) items[items.length - 1] += " " + t;
    else items.push(t);
    lastX = m[1];
  }
  if (!items.length || !items.every((t) => /^\d+\s/.test(t))) return null;
  const steps = items.map((t) => t.replace(/^(\d+)\s+/, "$1. "));
  /* As many arrows as boxes means the last step leads back to the first. */
  const arrows = (svg.match(/marker-end=/g) || []).length;
  return arrows >= steps.length
    ? `A loop of ${steps.length} steps: ${steps.join("; ")}; then back to step 1.`
    : `A sequence of ${steps.length} steps: ${steps.join("; ")}.`;
}

/** Make a diagram scalable and labelled. Returns [inlineSvg, standaloneSvg]. */
function prepareSvg(svg, { key, title, desc, role }) {
  const { width, minFont } = svgFacts(svg);
  /* At phone widths the diagram scrolls sideways at a size where its smallest
     text is 12 px; wider screens fit it to the column. */
  const minWidth = Math.ceil((width * 12) / minFont);
  /* Fixed print sizes come off the outer <svg> only; shapes inside keep theirs. */
  let out = svg
    .replace(/^<svg[^>]*>/, (tag) => tag.replace(/ width='[^']*'| height='[^']*'| style='[^']*'/g, ""))
    .replace(/id='ar'/g, `id='ar-${key}'`)
    .replace(/url\(#ar\)/g, `url(#ar-${key})`);
  const head =
    role === "img"
      ? `role="img" aria-labelledby="${key}-t ${key}-d"`
      : `role="group" aria-labelledby="${key}-t ${key}-d"`;
  out = out.replace(
    /^<svg /,
    `<svg class="fc-svg" ${head} style="--fc-minw:${minWidth}px" `,
  );
  out = out.replace(
    /^(<svg[^>]*>)/,
    `$1<title id="${key}-t">${escape(title)}</title><desc id="${key}-d">${escape(desc)}</desc>`,
  );
  /* Links inside diagrams point at chapter pages and get a readable name. */
  out = out.replace(/<a href='#(ch-[a-z0-9]+)'>/g, (_, id) => {
    const ch = META[id];
    return `<a href="${chapterHref(id)}" aria-label="Chapter ${ch.n}: ${escape(ch.title)}">`;
  });
  const standalone = out
    .replace(/ class="fc-svg"/, "")
    .replace(/ style="--fc-minw:\d+px"/, "")
    .replace(/^<svg /, `<svg style="background:#fff" `);
  return [out, `<?xml version="1.0" encoding="UTF-8"?>\n${standalone}\n`];
}

function writeFigure(file, svg) {
  fs.mkdirSync(OUT_FIGURES, { recursive: true });
  fs.writeFileSync(path.join(OUT_FIGURES, file), svg);
  return `${BASE}/figures/${file}`;
}

function figureBlock({ id, svg, standalone, caption, label }) {
  const href = writeFigure(`${id.replace(/^figure-/, "")}.svg`, standalone);
  return (
    `<figure id="${id}" class="fc-figure">` +
    `<div class="fc-figscroll" role="region" tabindex="0" aria-label="${escape(label)}">${svg}</div>` +
    `<figcaption>${caption ? `<span>${caption}</span>` : ""}` +
    `<a class="fc-full" href="${href}">Open full size<span class="fc-sr"> diagram: ${escape(label)}</span></a>` +
    `</figcaption></figure>`
  );
}

/* ---- 3. Chapter metadata ----------------------------------------------- */

const META = {};
for (const c of chapters) {
  const m = c.html.match(
    /^\s*<div class='chhead' style='--gc:([^']+)'><div class='t'><div class='gtag'>(.*?)<\/div><h1>(.*?)<\/h1><p class='lead'>(.*?)<\/p><\/div><div class='mm'>(<svg.*?<\/svg>)?<\/div><\/div>/s,
  );
  if (!m) throw new Error(`no chapter head in ${c.id}`);
  const [, colour, tag, title, lead, minimap] = m;
  c.body = c.html.slice(m[0].length);
  Object.assign(c, { colour, tag: text(tag), title: text(title), lead: text(lead), minimap, slug: SLUGS[c.id] });
  c.n = +c.tag.match(/Chapter (\d+)/)[1];
  META[c.id] = c;
}

/* ---- 4. Convert one chapter body --------------------------------------- */

function convert(c) {
  let body = c.body;
  const refs = count(/\s*\(p\.&nbsp;\d+[^)]*\)/g, body);
  body = body.replace(/\s*\(p\.&nbsp;\d+[^)]*\)/g, "");
  if (/\bp\.&nbsp;\d|page \d/.test(body)) throw new Error(`page reference left in ${c.id}`);

  body = body
    .replace(/ class=''/g, "")
    /* An empty corner cell is not a header. */
    .replace(/<th><\/th>/g, "<td></td>")
    .replace(/<a class='xl' href='#(ch-[a-z0-9]+)'>/g, (_, id) => `<a href="${chapterHref(id)}">`);
  if (/href='#/.test(body)) throw new Error(`unresolved in-book link in ${c.id}`);

  const ids = new Set();
  const uniqueId = (base) => {
    let id = base, k = 2;
    while (ids.has(id)) id = `${base}-${k++}`;
    ids.add(id);
    return id;
  };

  let section = { num: "", title: c.title, slug: "" };
  const tablesIn = {};
  let tableNo = 0;
  const connects = [];
  const figures = [];

  body = body.replace(
    /<h2(?: style='[^']*')?>(.*?)<\/h2>|<h3>(.*?)<\/h3>|<table[^>]*>.*?<\/table>|<figure>.*?<\/figure>/gs,
    (m, h2, h3) => {
      if (h2 !== undefined) {
        const t = text(h2);
        const hm = t.match(/^(\d+\.\d+)\s+(.*)$/);
        if (!hm) throw new Error(`unnumbered section "${t}" in ${c.id}`);
        const id = uniqueId(slugify(hm[2]));
        section = { num: hm[1], title: hm[2], slug: id };
        const inner = h2.replace(/^\d+\.\d+\s+/, "");
        return `<h2 id="${id}"><span class="fc-num">${hm[1]}</span> ${inner}</h2>`;
      }
      if (h3 !== undefined) return `<h3 id="${uniqueId(slugify(text(h3)))}">${h3}</h3>`;

      if (m.startsWith("<table")) {
        tableNo++;
        const k = (tablesIn[section.num] = (tablesIn[section.num] || 0) + 1);
        const heads = [...m.matchAll(/<th>(.*?)<\/th>/g)].map((x) => text(x[1]));
        const cols = count(/<col /g, m) || heads.length;
        const rows = count(/<tr>/g, m) - 1;
        const isConnections = heads[0] === "Connected chain";
        if (isConnections) {
          for (const r of m.matchAll(/<tr><td><a href="[^"]*\/([a-z0-9-]+)\/">/g)) connects.push(r[1]);
        }
        const capId = uniqueId(`table-${c.n}-${tableNo}`);
        const caption = isConnections
          ? `Chains connected to ${c.title}`
          : `${section.num} ${section.title}${k > 1 ? `, table ${k}` : ""}`;
        const table = m.replace(/^<table[^>]*>/, `<table><caption id="${capId}" class="fc-sr">${escape(caption)}</caption>`);
        const cls = [`fc-table`, `fc-cols-${Math.min(cols, 6)}`, rows > 12 ? "fc-tall" : ""].filter(Boolean).join(" ");
        const hint = cols >= 3 ? `<p class="fc-scroll-hint" aria-hidden="true">Scroll sideways to see the whole table →</p>` : "";
        return `${hint}<div class="${cls}" role="region" tabindex="0" aria-labelledby="${capId}">${table}</div>`;
      }

      // figure
      const svg = m.match(/<svg.*?<\/svg>/s)[0];
      const capHtml = (m.match(/<figcaption>(.*?)<\/figcaption>/s) || [])[1];
      const capText = capHtml ? text(capHtml) : null;
      const num = capText?.match(/^Figure (\d+\.\d+)/)?.[1];
      const key = num ? `figure-${num.replace(".", "-")}` : uniqueId(`figure-${section.num.replace(".", "-")}`);
      ids.add(key);
      const title = capText ?? `${section.num} ${section.title}`;
      const descKey = num ?? section.num;
      const desc = DESCRIPTIONS[descKey] ?? stepsDescription(svg);
      if (!desc) throw new Error(`no description for diagram ${descKey} in ${c.id}: add one to figure-descriptions.json`);
      const [inline, standalone] = prepareSvg(svg, { key, title, desc, role: "img" });
      figures.push({ key: descKey, title, desc });
      return figureBlock({ id: key, svg: inline, standalone, caption: capHtml?.trim(), label: title });
    },
  );
  if (/style='(?!width:\d+%)/.test(body.replace(/<svg.*?<\/svg>/gs, ""))) throw new Error(`inline style left in ${c.id}`);

  const mini = c.minimap
    ? prepareSvg(c.minimap, {
        key: `minimap-${c.slug}`,
        title: `Where ${c.title} sits in the factory`,
        desc: "A small map of the factory’s chains with this chapter highlighted. Each circle links to its chapter.",
        role: "group",
      })[0]
    : null;

  return { body, refs, connects: [...new Set(connects)], figures, minimap: mini };
}

/* ---- 5. Front matter: the factory map ---------------------------------- */

function convertMap() {
  const mapSection = front.match(/<h2 style='margin-top:0'>The factory map<\/h2>(.*?)<div class='box'>/s)[1];
  const svg = mapSection.match(/<svg class='map'.*?<\/svg>/s)[0];
  const cards = count(/ &middot; page \d+</g, svg);
  const cleaned = svg
    .replace(/ &middot; page \d+</g, "<")
    .replace(/<a href='#(ch-[a-z0-9]+)'>/g, (_, id) => `<a href='#${id}'>`);
  const [inline, standalone] = prepareSvg(cleaned, {
    key: "factory-map",
    title: "The factory map",
    desc: "Production Execution sits at the centre, ringed by the other ten areas of the factory, with lines for the hand-offs between them. Each box links to its chapter.",
    role: "group",
  });
  const href = writeFigure("factory-map.svg", standalone);
  const html =
    `<figure id="factory-map-figure" class="fc-figure fc-map">` +
    `<div class="fc-figscroll" role="region" tabindex="0" aria-label="The factory map">${inline.replace(/ class='map'/, "")}</div>` +
    `<figcaption><a class="fc-full" href="${href}">Open full size<span class="fc-sr"> diagram: the factory map</span></a></figcaption></figure>`;
  return { html, cards };
}

/* ---- Run --------------------------------------------------------------- */

fs.mkdirSync(OUT_CHAPTERS, { recursive: true });
fs.mkdirSync(OUT_FRONT, { recursive: true });

const report = { rejoinedTables: rejoined, chapters: [] };
for (const c of chapters) {
  if (ONLY.length && !ONLY.includes(c.slug)) continue;
  const r = convert(c);
  fs.writeFileSync(path.join(OUT_CHAPTERS, `${c.slug}.html`), r.body.trim() + "\n");
  if (r.minimap) fs.writeFileSync(path.join(OUT_CHAPTERS, `${c.slug}.minimap.html`), r.minimap + "\n");
  report.chapters.push({
    n: c.n, slug: c.slug, title: c.title, tag: c.tag, colour: c.colour, lead: c.lead,
    pageRefsRemoved: r.refs, connects: r.connects, figures: r.figures.map((f) => f.key),
  });
}
const map = convertMap();
fs.writeFileSync(path.join(OUT_FRONT, "factory-map.html"), map.html + "\n");
report.mapPageLabelsRemoved = map.cards;
console.log(JSON.stringify(report, null, 2));
