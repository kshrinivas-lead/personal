import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/metadata";
import { GROUNDED_PUBLISHED } from "@/config";
import { CASES, casePath } from "@/content/cases";
import { JsonLd, personJsonLd } from "@/components/JsonLd";
import { RowLink, RowList } from "@/components/RowLink";

/* The home page names its own address; the layout deliberately does not
   (see layout.tsx). */
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  type: "website",
});

type Piece = { kind: string; title: string; href: string };
type Body = { label: string; name: string; blurb: string; pieces: Piece[]; more?: Piece };

/* Four bodies of work, not a feed of equal posts. Each row is the link;
   there are no buttons inside the cards. */
const BODIES: Body[] = [
  {
    label: "Frameworks",
    name: "Tools a leadership team can run",
    blurb:
      "Open diagnostics and question sets, built to be used in the room rather than admired from a distance.",
    pieces: [
      ...(GROUNDED_PUBLISHED
        ? [{ kind: "Concept note", title: "Grounded: is the organisation ready for this AI investment?", href: "/grounded" }]
        : []),
      { kind: "Article + workbook", title: "Structural Tension Framework for Today’s Organizations", href: "/structural-tension" },
      { kind: "Article", title: "Your org chart is a record of old reasons", href: "/org-design" },
    ],
  },
  {
    label: "AI governance",
    name: "Governing what AI does, not just what it says",
    blurb:
      "Where the right to act sits, and what a decision worth trusting is made of.",
    pieces: [
      { kind: "Public brief", title: "The Operational Authority Layer", href: "/governance" },
      { kind: "Article", title: "The physics of an autonomous decision", href: "/governance/autonomous-decision" },
      { kind: "Article", title: "Decision Intelligence: why most organisations have data, not decisions", href: "/decision-intelligence" },
    ],
  },
  {
    label: "Cases",
    name: "Real decisions, argued in the open",
    blurb:
      "Board and leadership calls told neutrally, then my argument, then the questions worth taking back to your own table.",
    pieces: CASES.map((c) => ({ kind: "Case", title: c.title, href: casePath(c.slug) })),
    more: { kind: "", title: "All cases", href: "/cases" },
  },
  {
    label: "Field notes",
    name: "Long references, kept current",
    blurb:
      "Working documents for people who have to explain how the thing actually runs.",
    pieces: [
      { kind: "Working reference", title: "The Factory as a System of Chains", href: "/work/field-notes/factory-chains" },
      { kind: "Handbook", title: "Inside the Machine: how neural networks think", href: "/writing/inside-the-machine" },
    ],
  },
];

export default function Home() {
  return (
    <div>
      <JsonLd data={personJsonLd} />

      {/* ---- Hero: a big argument, then the person ----------------------- */}
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
        <p className="u-eyebrow">Enterprise AI · Governance · Transformation</p>

        <h1 className="u-display mt-6 text-[2.4rem] leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
          Your company knows exactly who is allowed to approve a &pound;2m payment.{" "}
          <span className="font-serif font-normal italic tracking-[-0.01em] text-ink-muted dark:text-ink-muted-dk">
            It has no answer for the AI&nbsp;agent that just&nbsp;raised&nbsp;one.
          </span>
        </h1>

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <p className="max-w-[36rem] text-lg text-ink-body sm:text-xl dark:text-ink-body-dk">
              My work is deliberate. I take one hard question at a time and look
              at it from every side: the builder&rsquo;s, the operator&rsquo;s,
              the person whose work will change. Then I share all of it, the
              reasoning as well as the answer.
            </p>

            <div className="u-sans mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
              >
                Explore the work <span aria-hidden="true">&darr;</span>
              </a>
              <Link href="/about" className="u-link text-sm font-semibold">
                About me
              </Link>
            </div>
          </div>

          {/* Bio card. The portrait is a head-and-shoulders crop of
              shrinivas-kulkarni.jpg, made for this 80px circle. */}
          <aside className="u-sans flex items-start gap-4 self-start border-t border-ink pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0 dark:border-ink-dk">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimised */}
            <img
              src="/shrinivas-kulkarni-portrait.jpg"
              alt="Shrinivas Kulkarni"
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-rule dark:ring-rule-dk"
            />
            <div>
              <p className="font-semibold text-ink dark:text-ink-dk">Shrinivas Kulkarni</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted dark:text-ink-muted-dk">
                Twenty-six years in enterprise technology. Business Head, AI.
                Visiting faculty, Symbiosis. Stanford LEAD. MBA (Strategy).
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ---- Latest: one piece gets the spotlight ------------------------ */}
      <section id="work" className="scroll-mt-6 border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="u-eyebrow">Latest</p>

          <Link
            href="/work/field-notes/factory-chains"
            className="group mt-5 grid gap-6 rounded-lg border border-rule bg-paper-raised p-7 transition-colors hover:border-ink sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end dark:border-rule-dk dark:bg-paper-raised-dk dark:hover:border-ink-dk"
          >
            <div>
              <p className="u-eyebrow">Field notes · Working reference</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                The Factory as a System of Chains
              </h2>
              <p className="mt-4 max-w-[38rem] text-ink-body dark:text-ink-body-dk">
                How an Indian automotive or auto-component plant runs: fifteen
                chapters on its process chains, how each one hands over to the
                next, and where things usually go wrong.
              </p>
            </div>
            <span className="u-sans inline-flex items-center gap-2 text-sm font-semibold text-ink dark:text-ink-dk">
              Read the reference
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ---- The body of work: four groups ------------------------------- */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="u-eyebrow">The work</p>
          <h2 className="u-display mt-3 text-3xl leading-[1.1] sm:text-[2.5rem]">
            Four bodies of work,{" "}
            <span className="font-serif font-normal italic tracking-normal text-ink-muted dark:text-ink-muted-dk">
              all of it open.
            </span>
          </h2>

          <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {BODIES.map((b) => (
              <div key={b.label} className="flex flex-col">
                <p className="u-eyebrow">{b.label}</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug sm:text-[1.4rem]">{b.name}</h3>
                <p className="mt-2 mb-5 text-[0.95rem] text-ink-muted dark:text-ink-muted-dk">{b.blurb}</p>

                <RowList>
                  {b.pieces.map((p) => (
                    <RowLink key={p.href} href={p.href} kind={p.kind} title={p.title} />
                  ))}
                </RowList>
                {b.more && (
                  <Link href={b.more.href} className="u-link u-sans mt-3 self-start text-sm">
                    {b.more.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Point of view ------------------------------------------------- */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-3xl">
            <p className="u-eyebrow">Point of view</p>

            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Four views, and the strongest objection to each
            </h2>

            <div className="u-prose mt-5 text-ink-body dark:text-ink-body-dk">
              <p>
                Why an idea isn&rsquo;t finished until it&rsquo;s practical. Why
                reliability, and the right to act, sit outside the model. Why the
                bottleneck is the organisation, not the technology. And the
                second-order effects of AI that deserve an honest conversation.
              </p>
            </div>

            <Link href="/point-of-view" className="u-link u-sans mt-6 inline-block text-sm font-semibold">
              Read the point of view &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
