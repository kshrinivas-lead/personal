import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { CASES, SERIES_NAME, casePath } from "@/content/cases";

export const metadata: Metadata = pageMetadata({
  path: "/writing",
  title: "Writing — Shrinivas Kulkarni",
  description:
    "Essays and briefs on how organisations reason, decide, and govern the consequences of both, grouped by series.",
  type: "website",
});

type Series = {
  name: string;
  blurb: string;
  pieces: { kind: string; title: string; href: string }[];
  more?: { label: string; href: string };
};

const SERIES: Series[] = [
  {
    name: "Governance",
    blurb:
      "Why governing what an AI system says is not the same as governing what it does.",
    pieces: [
      {
        kind: "Brief",
        title: "The Operational Authority Layer",
        href: "/governance",
      },
      {
        kind: "Article",
        title: "The physics of an autonomous decision",
        href: "/governance/autonomous-decision",
      },
    ],
  },
  {
    name: "AI, explained for business",
    blurb:
      "How AI systems actually work, in plain language, and what that means for the people who approve and govern them.",
    pieces: [
      {
        kind: "Handbook (PDF)",
        title:
          "Inside the Machine: How Neural Networks Think, and Why We Still Can’t Fully Explain Them",
        href: "/writing/inside-the-machine",
      },
    ],
  },
  {
    name: "Decision Intelligence",
    blurb:
      "The discipline of turning information into a choice someone can stand behind.",
    pieces: [
      {
        kind: "Article",
        title:
          "Decision Intelligence — why most organisations have data, not decisions",
        href: "/decision-intelligence",
      },
    ],
  },
  {
    name: "Organisation design",
    blurb:
      "How work is arranged, who answers for it, and which reasons for the structure still hold.",
    pieces: [
      {
        kind: "Article",
        title: "Your org chart is a record of old reasons",
        href: "/org-design",
      },
      {
        kind: "Article + workbook",
        title: "Structural Tension Framework for Today’s Organizations",
        href: "/structural-tension",
      },
    ],
  },
  {
    name: SERIES_NAME,
    blurb:
      "Case studies of real board and leadership decisions: the case told neutrally, then my argument, then lessons and questions.",
    pieces: CASES.map((c) => ({
      kind: "Case",
      title: c.title,
      href: casePath(c.slug),
    })),
    more: { label: "All cases", href: "/cases" },
  },
];

export default function Writing() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">Writing</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Essays on how organisations reason, decide, and govern
        </h1>
        <p className="u-measure mt-5 text-lg italic text-ink-body dark:text-ink-body-dk">
          Grouped by series. Each piece stands alone.
        </p>
      </header>

      {SERIES.map((s) => (
        <section
          key={s.name}
          className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk"
        >
          <p className="u-eyebrow">{s.name}</p>
          <p className="u-measure mt-3 text-ink-body dark:text-ink-body-dk">
            {s.blurb}
          </p>
          <ul className="mt-6 space-y-4">
            {s.pieces.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="u-link text-lg font-semibold">
                  {p.title}
                </Link>
                <span className="u-sans ml-3 text-xs text-ink-muted dark:text-ink-muted-dk">
                  {p.kind}
                </span>
              </li>
            ))}
          </ul>
          {s.more && (
            <Link
              href={s.more.href}
              className="u-link u-sans mt-6 inline-block text-sm font-semibold"
            >
              {s.more.label} &rarr;
            </Link>
          )}
        </section>
      ))}
    </div>
  );
}
