import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { RowLink, RowList } from "@/components/RowLink";
import { ANGLES, anglePath } from "@/content/angles";

/* Everything on the site, grouped by the question it answers rather than
   by what kind of thing it is. /writing redirects here. */
export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "The Work: What Must an Organisation Become When AI Can Do the Work?",
  description:
    "Four angles on one question: getting ready for AI, governing what it does, reorganising the work, and preparing the leaders who will run it. Frameworks, essays, cases and field notes.",
  type: "website",
});

export default function Work() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">The work</p>
        <PageTitle title="What must an organisation become" accent="when AI can do the work?" />
        <p className="u-lead u-measure mt-7">
          One question, looked at from four sides. Each has a hard question of
          its own, and each has something built to test the answer: a
          framework, an essay with its strongest objection, a case or a working
          reference.
        </p>
      </header>

      {ANGLES.map((a, i) => (
        <section key={a.slug} className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
          <p className="u-eyebrow">
            {String(i + 1).padStart(2, "0")} · {a.name}
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-snug">
            <Link href={anglePath(a.slug)} className="hover:underline hover:decoration-rule-strong hover:underline-offset-4">
              {a.question}
            </Link>
          </h2>
          <p className="u-measure mt-3 text-ink-body dark:text-ink-body-dk">{a.blurb}</p>
          <RowList className="mt-6">
            {a.pieces.map((p) => (
              <RowLink key={p.href} href={p.href} kind={p.kind} title={p.title} note={p.note} />
            ))}
          </RowList>
          <Link href={anglePath(a.slug)} className="u-link u-sans mt-4 inline-block text-sm font-semibold">
            More on {a.name.toLowerCase()} &rarr;
          </Link>
        </section>
      ))}

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <p className="u-eyebrow">Underneath all four</p>
        <p className="u-measure mt-3 text-ink-body dark:text-ink-body-dk">
          Four views on AI in organisations, each paired with the strongest
          objection I know.
        </p>
        <Link href="/point-of-view" className="u-link u-sans mt-4 inline-block text-sm font-semibold">
          Read the point of view &rarr;
        </Link>
      </section>
    </div>
  );
}
