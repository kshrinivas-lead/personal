/**
 * The contents list for "The Factory as a System of Chains".
 *
 * This one list drives the hub's grouped contents, every chapter's previous
 * and next links, the "Connects to" links, the page titles and descriptions,
 * and the sitemap. Adding a chapter means:
 *
 *   1. write its body as src/content/factory-chains/chapters/<slug>.html
 *      (same markup as the others: numbered h2 with an id, tables wrapped in
 *      .fc-table, diagrams in .fc-figure);
 *   2. add one entry to CHAPTERS below, in reading order, with `added` set
 *      to the day it goes live so it carries a "New" label for 30 days;
 *   3. add one line to CHANGES.
 *
 * `lead` and `blurb` are the book's own words, from the chapter opening and
 * the printed contents page. Keep them verbatim.
 */

export const BOOK_TITLE = "The Factory as a System of Chains";
export const BASE_PATH = "/work/field-notes/factory-chains";
export const MAP_PAGE = "/work/field-notes/factory-process-map";

export const PDF = {
  href: `${BASE_PATH}/factory-as-a-system-of-chains-2026-11.pdf`,
  fileName: "factory-as-a-system-of-chains-2026-11.pdf",
  asset: "factory-chains-pdf-2026-11",
  edition: "November 2026",
  pages: 75,
};

export const OG_IMAGE = "/og/og-factory-chains.png";

/** Day the web edition first went live. */
export const PUBLISHED = "2026-12-14";

export type GroupKey = "commercial" | "shopfloor" | "enabling" | "across" | "reference";

/** Hub groups, in the order they appear. Taken from the book's own map. */
export const GROUPS: { key: GroupKey; title: string }[] = [
  { key: "commercial", title: "Commercial backbone" },
  { key: "shopfloor", title: "Shop-floor support" },
  { key: "enabling", title: "Enabling functions" },
  { key: "across", title: "How the chains fit together" },
  { key: "reference", title: "Reference" },
];

export type Chapter = {
  /** URL segment. Never change it once published. */
  slug: string;
  /** Chapter number, as printed in the book and the section numbers. */
  n: number;
  title: string;
  /** The eyebrow over the title, as printed: "Chapter 5 · Commercial backbone". */
  tag: string;
  group: GroupKey;
  /** The chapter's opening paragraph, verbatim. Used as the summary. */
  lead: string;
  /** The one-line scope from the printed contents page, verbatim. */
  blurb: string;
  /** Slugs from the chapter's own table of connected chains, in order. */
  connects: string[];
  /** ISO date of the last correction or addition. */
  updated: string;
  /** ISO date a chapter added after launch went live; drives the "New" label. */
  added?: string;
};

export const CHAPTERS: Chapter[] = [
  {
    slug: "production-execution",
    n: 1,
    title: "Production Execution",
    tag: "Chapter 1 · The centre",
    group: "shopfloor",
    lead: "Where parts are actually made. Planning releases orders, the shop floor turns material into good parts, and what really happened flows back to planning, stock, quality and costing.",
    blurb: "Make: orders, material to line, set-up, recording, rework, job work",
    connects: ["plan-to-produce", "inventory-and-warehouse", "quality-management", "maintenance-and-tooling", "record-to-report", "hr-and-payroll", "ehs-and-statutory-compliance"],
    updated: PUBLISHED,
  },
  {
    slug: "plan-to-produce",
    n: 2,
    title: "Plan-to-Produce",
    tag: "Chapter 2 · Commercial backbone",
    group: "commercial",
    lead: "Turns what the customer wants into what the plant will make and buy, then adjusts as reality diverges. It sits between order-to-cash and procure-to-pay and decides what both of them do.",
    blurb: "Demand, MRP, capacity, scheduling, supplier schedules",
    connects: ["order-to-cash", "production-execution", "procure-to-pay", "inventory-and-warehouse", "engineering-and-product-development"],
    updated: PUBLISHED,
  },
  {
    slug: "procure-to-pay",
    n: 3,
    title: "Procure-to-Pay",
    tag: "Chapter 3 · Commercial backbone",
    group: "commercial",
    lead: "Everything from “we need something” to “the supplier is paid and the books are right”. It moves material in and cash out, and it carries most of the plant’s tax and supplier-quality obligations.",
    blurb: "Sourcing, orders, receipt, invoice matching, tax, payment, job work and imports",
    connects: ["plan-to-produce", "inventory-and-warehouse", "quality-management", "maintenance-and-tooling", "engineering-and-product-development", "record-to-report"],
    updated: PUBLISHED,
  },
  {
    slug: "inventory-and-warehouse",
    n: 4,
    title: "Inventory and Warehouse",
    tag: "Chapter 4 · Shop-floor support",
    group: "shopfloor",
    lead: "Holds the plant’s material, work in progress and finished goods, and moves them to where they are needed. It is where the physical and the recorded picture of the factory meet.",
    blurb: "Stores, line feeding, finished goods, packaging, valuation, dispatch yard",
    connects: ["plan-to-produce", "procure-to-pay", "production-execution", "order-to-cash", "record-to-report"],
    updated: PUBLISHED,
  },
  {
    slug: "order-to-cash",
    n: 5,
    title: "Order-to-Cash",
    tag: "Chapter 5 · Commercial backbone",
    group: "commercial",
    lead: "Everything from “the customer wants something” to “cash is collected and reconciled”. In automotive, the customer sets most of the rules: schedules, labels, portals, prices and, often, deductions.",
    blurb: "Schedules, pricing, dispatch, invoicing, collection, deductions, exports, aftermarket",
    connects: ["plan-to-produce", "inventory-and-warehouse", "quality-management", "record-to-report"],
    updated: PUBLISHED,
  },
  {
    slug: "quality-management",
    n: 6,
    title: "Quality Management",
    tag: "Chapter 6 · Shop-floor support",
    group: "shopfloor",
    lead: "Decides what is fit to use and fit to ship, proves it with records, and acts when something is not. It runs through every other chain: receipt, process, dispatch and the customer’s own line.",
    blurb: "Inspection, control plans, non-conformance, complaints, supplier quality, traceability",
    connects: ["production-execution", "procure-to-pay", "order-to-cash", "engineering-and-product-development"],
    updated: PUBLISHED,
  },
  {
    slug: "maintenance-and-tooling",
    n: 7,
    title: "Maintenance and Tooling",
    tag: "Chapter 7 · Shop-floor support",
    group: "shopfloor",
    lead: "Keeps machines, dies, tools, gauges and utilities ready to run. A stopped press, a worn die or a failed compressor stops the whole chain behind it.",
    blurb: "Preventive and breakdown maintenance, spares, dies and moulds, calibration, utilities",
    connects: ["production-execution", "procure-to-pay", "ehs-and-statutory-compliance"],
    updated: PUBLISHED,
  },
  {
    slug: "engineering-and-product-development",
    n: 8,
    title: "Engineering and Product Development",
    tag: "Chapter 8 · Enabling functions",
    group: "enabling",
    lead: "Defines what is made and how: the quote, the drawing, the bill of materials, the process, the tools, the approval and every later change. Its output is the master data the rest of the factory runs on.",
    blurb: "Enquiry and quote, APQP, PPAP, engineering change, master data",
    connects: ["plan-to-produce", "quality-management", "procure-to-pay"],
    updated: PUBLISHED,
  },
  {
    slug: "record-to-report",
    n: 9,
    title: "Record-to-Report (Finance)",
    tag: "Chapter 9 · Enabling functions",
    group: "enabling",
    lead: "Records every transaction the other chains create, turns them into cost, profit, tax returns and statements, and watches cash. It is where the factory’s physical activity becomes numbers that can be audited.",
    blurb: "Costing, ledgers, GST and TDS, month-end, working capital, audit",
    connects: ["order-to-cash", "procure-to-pay", "production-execution", "inventory-and-warehouse", "hr-and-payroll"],
    updated: PUBLISHED,
  },
  {
    slug: "hr-and-payroll",
    n: 10,
    title: "HR and Payroll",
    tag: "Chapter 10 · Enabling functions",
    group: "enabling",
    lead: "Brings in people, schedules them against the production plan, pays them correctly and keeps the plant within the law on labour. Who is on which shift, and how skilled, shapes what the line can do.",
    blurb: "Workforce types, shifts, payroll, contract labour, skills, industrial relations",
    connects: ["production-execution", "record-to-report", "ehs-and-statutory-compliance"],
    updated: PUBLISHED,
  },
  {
    slug: "ehs-and-statutory-compliance",
    n: 11,
    title: "EHS and Statutory Compliance",
    tag: "Chapter 11 · Enabling functions",
    group: "enabling",
    lead: "Keeps people safe, the environment protected and the plant licensed to run. It sets limits on what the shop floor may do and can stop it entirely.",
    blurb: "Licences, safety systems, environment, hazardous waste, audits",
    connects: ["production-execution", "maintenance-and-tooling", "hr-and-payroll"],
    updated: PUBLISHED,
  },
  {
    slug: "how-the-chains-connect",
    n: 12,
    title: "How the Chains Connect",
    tag: "Chapter 12 · Across all chains",
    group: "across",
    lead: "The chains of the factory are connected through hand-offs, shared master data and shared timing. This chapter lists all of them, follows one part from enquiry to payment, and shows where the seams are.",
    blurb: "All hand-offs, shared master data, one part’s journey end to end",
    connects: [],
    updated: PUBLISHED,
  },
  {
    slug: "cross-chain-loops",
    n: 13,
    title: "Cross-Chain Loops",
    tag: "Chapter 13 · Across all chains",
    group: "across",
    lead: "Some of the factory’s hardest problems are not inside any one chain. They are loops that cross three or four of them, and so are owned by nobody. This chapter describes the commonest ones and how they run today.",
    blurb: "Schedule change, deduction recovery, engineering change, new launch, breakdown, recall, month-end",
    connects: [],
    updated: PUBLISHED,
  },
  {
    slug: "variations-by-plant-type",
    n: 14,
    title: "Variations by Plant Type",
    tag: "Chapter 14 · Across all chains",
    group: "across",
    lead: "The same chains run in every plant, but they carry different weight. A vehicle maker, a Tier-1 supplier, a small Tier-3 casting shop and a spares business each live with a different mix of constraints.",
    blurb: "OEM, Tier-1, Tier-2/3, aftermarket, exports; what scales and what does not",
    connects: [],
    updated: PUBLISHED,
  },
  {
    slug: "glossary",
    n: 15,
    title: "Glossary and Document Index",
    tag: "Chapter 15 · Across all chains",
    group: "reference",
    lead: "Terms and abbreviations used in the book, and an index of the documents that move between the chains.",
    blurb: "Terms and abbreviations; which documents belong to which chain",
    connects: [],
    updated: PUBLISHED,
  },
];

/** Dated corrections and new chapters, newest first. */
export const CHANGES: { date: string; text: string; slug?: string }[] = [
  {
    date: PUBLISHED,
    text: "First web edition: fifteen chapters, the factory map and the November 2026 PDF.",
  },
];

/* ---- Helpers ----------------------------------------------------------- */

export const chapterPath = (slug: string) => `${BASE_PATH}/${slug}`;

export function getChapter(slug: string): Chapter {
  const c = CHAPTERS.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown chapter: ${slug}`);
  return c;
}

export function neighbours(slug: string) {
  const i = CHAPTERS.findIndex((c) => c.slug === slug);
  return { prev: CHAPTERS[i - 1], next: CHAPTERS[i + 1] };
}

/** True for 30 days after a chapter added later goes live. Evaluated at
 *  build time, so the label drops off at the first deploy after that. */
export function isNew(c: Chapter, now = new Date()) {
  if (!c.added) return false;
  const days = (now.getTime() - new Date(`${c.added}T00:00:00Z`).getTime()) / 86_400_000;
  return days >= 0 && days < 30;
}

export const lastUpdated = () =>
  CHAPTERS.reduce((d, c) => (c.updated > d ? c.updated : d), PUBLISHED);

/** "14 December 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
