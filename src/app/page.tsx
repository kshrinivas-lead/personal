import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/metadata";
import { GROUNDED_PUBLISHED } from "@/config";
import { CASES, casePath } from "@/content/cases";
import { JsonLd, personJsonLd } from "@/components/JsonLd";

/* The home page names its own address; the layout deliberately does not
   (see layout.tsx). */
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  type: "website",
});

export default function Home() {
  return (
    <div>
      <JsonLd data={personJsonLd} />
      {/* ---- The hero is an argument, not a banner ------------------------- */}
      <section className="mx-auto max-w-3xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
        <p className="u-eyebrow">
          Enterprise AI · Governance · Transformation
        </p>

        <h1 className="mt-5 text-3xl font-semibold leading-[1.15] sm:text-[2.75rem]">
          Your company knows exactly who is allowed to approve a &pound;2m payment.
          It has no answer for the AI agent that just raised one.
        </h1>

        <div className="u-prose mt-7 text-lg text-ink-body sm:text-xl dark:text-ink-body-dk">
          <p>
            That gap isn&rsquo;t really about technology. It&rsquo;s what happens
            when organisations meet a new idea with old thinking, either accepting
            it too fast or rejecting it too fast.
          </p>
          <p>
            My work is deliberate. I take one hard question at a time and look at
            it from every side: the builder&rsquo;s, the operator&rsquo;s, the
            person whose work will change. I test what holds, drop what
            doesn&rsquo;t, and turn what&rsquo;s left into something a team can
            actually run.
          </p>
          <p>
            Then I share all of it, the reasoning as well as the answer. Better
            leaders, teams and organisations aren&rsquo;t built by being handed
            conclusions. They&rsquo;re built by learning how to reach them.
          </p>
        </div>

        <p className="u-sans mt-8 text-sm text-ink-muted dark:text-ink-muted-dk">
          Shrinivas Kulkarni — twenty-six years in enterprise technology. Business
          Head, AI. Visiting faculty, Symbiosis. Stanford LEAD. MBA (Strategy).
        </p>
      </section>

      {/* ---- Published work: full-width band, cards centred ----------------
           Four cards no longer fit the reading measure, so this section
           breaks out of the 3xl column: the band spans the page, the card
           grid is centred and capped at 6xl, two cards per row. */}
      <section className="border-t border-rule py-14 sm:py-20 dark:border-rule-dk">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="u-eyebrow">Published</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {GROUNDED_PUBLISHED && (
            <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
              <p className="u-eyebrow">Concept Note v1.0</p>

              <h2 className="mt-3 text-xl font-semibold leading-snug">
                Grounded — a framework for testing whether an organisation is
                ready for the AI investment in front of it
              </h2>

              <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
                Most AI investments do not fail because the technology is weak.
                They fail because the foundation underneath them was never
                tested before the capital was committed. Grounded is an open
                diagnostic for running that test — ten blocks, three gates that
                cannot be averaged away, and a verdict rather than a score.
              </p>

              <Link
                href="/grounded"
                className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
              >
                Read the framework
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          )}

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Case · Leadership, boards and accountability</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              {CASES[0].title}
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              {CASES[0].hook}
            </p>

            <div className="u-sans mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href={casePath(CASES[0].slug)}
                className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
              >
                Read the case
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link href="/cases" className="u-link text-sm">
                All cases
              </Link>
            </div>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Public Brief</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              The Operational Authority Layer — governing what AI systems do,
              not just what they say
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              Guardrails govern content. Application rules govern individual
              tools. Monitoring governs after the fact. None of them govern the
              entity — where the consequence lives. This brief argues for a new
              layer of the enterprise stack: one that defines what an AI system
              is structurally permitted to do before an action commits, and
              records every decision permanently.
            </p>

            <Link
              href="/governance"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the brief
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Article</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              The physics of an autonomous decision
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              Why governing what an AI system says is not the same as
              governing what it does. The six structural properties an
              authority layer requires, and a six-question test worth running
              on your own AI estate — no architecture diagrams needed.
            </p>

            <Link
              href="/governance/autonomous-decision"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the article
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Article</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Decision Intelligence — why most organisations have data, not
              decisions
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              Every organisation can produce a dashboard. Almost none can
              produce the reasoning behind their last big call. The four
              properties of a decision worth trusting, where AI genuinely
              helps — and where it should stay out of the choosing.
            </p>

            <Link
              href="/decision-intelligence"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the article
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Article</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Your org chart is a record of old reasons
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              Every department boundary exists because something was once
              hard. Why work crosses departments while accountability does not,
              and what changes when you organise around functions and give each
              one a single owner.
            </p>

            <Link
              href="/org-design"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the article
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Article + workbook</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              Structural Tension Framework for Today&rsquo;s Organizations
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              Robert Fritz&rsquo;s ideas as five stages of questions a
              leadership team can work through: vision, current reality,
              structure, people and action, adapted for today&rsquo;s
              organizations, with a workbook to fill in.
            </p>

            <Link
              href="/structural-tension"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the article
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>

          <article className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
            <p className="u-eyebrow">Field Notes · Working reference</p>

            <h2 className="mt-3 text-xl font-semibold leading-snug">
              The Factory as a System of Chains
            </h2>

            <p className="mt-4 mb-7 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
              How an Indian automotive or auto-component plant runs: fifteen
              chapters on its process chains, how each one hands over to the
              next, and where things usually go wrong.
            </p>

            <Link
              href="/work/field-notes/factory-chains"
              className="u-sans mt-auto inline-flex items-center gap-2 self-start rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
            >
              Read the reference
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>
        </div>
        </div>
      </section>

      {/* ---- Point of view ------------------------------------------------- */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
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
      </section>
    </div>
  );
}
