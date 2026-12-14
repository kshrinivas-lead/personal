import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { RowLink, RowList } from "@/components/RowLink";
import { CASES, SERIES_NAME, casePath } from "@/content/cases";

export const metadata: Metadata = pageMetadata({
  path: "/writing",
  title: "Writing on AI Governance, Decisions and Organisations",
  description:
    "Essays and briefs on AI governance, AI agents, decision intelligence and organisation design: how organisations reason, decide and govern the consequences.",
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
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">Writing</p>
        <PageTitle
          title="Essays on how organisations reason, decide, and govern."
          accent="Grouped by series. Each piece stands alone."
        />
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
          <RowList className="mt-6">
            {s.pieces.map((p) => (
              <RowLink key={p.href} href={p.href} kind={p.kind} title={p.title} />
            ))}
          </RowList>
          {s.more && (
            <Link
              href={s.more.href}
              className="u-link u-sans mt-4 inline-block text-sm font-semibold"
            >
              {s.more.label} &rarr;
            </Link>
          )}
        </section>
      ))}
    </div>
  );
}
