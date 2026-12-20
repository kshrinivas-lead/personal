import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";
import { RowLink, RowList } from "@/components/RowLink";
import { AUDIENCES, IdeaCard } from "@/components/AngleParts";
import { pageMetadata } from "@/lib/metadata";
import { ANGLES, CORE_QUESTION, anglePath, getAngle } from "@/content/angles";

/* One page per angle on the core question. The four are built at export
   time; any other /work/<x> is a 404 (field notes live at their own static
   path and take precedence). */
export const dynamicParams = false;

export function generateStaticParams() {
  return ANGLES.map((a) => ({ angle: a.slug }));
}

type Props = { params: Promise<{ angle: string }> };

const DESCRIPTIONS: Record<string, string> = {
  "getting-ready":
    "Is the organisation ready to start? Grounded, an open AI investment readiness framework, and a free toolkit for testing the foundations before the money is committed.",
  governing:
    "Who decides once AI acts? Essays and a public brief on AI agent governance, operational authority and decision intelligence.",
  reorganising:
    "How should work be organised when AI can do part of it? Organisation design, the structural tension framework and field notes on how a factory actually runs.",
  leaders:
    "Who will lead it? Teaching, teaching cases on boards and accountability, and a plain-language handbook on how AI works, for the people who will lead the change.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getAngle((await params).angle);
  return pageMetadata({
    path: anglePath(a.slug),
    title: `${a.name}: ${a.question} — Shrinivas Kulkarni`,
    description: DESCRIPTIONS[a.slug],
    type: "website",
  });
}

export default async function AnglePage({ params }: Props) {
  const { angle: slug } = await params;
  const a = getAngle(slug);
  const i = ANGLES.findIndex((x) => x.slug === slug);
  const next = ANGLES[(i + 1) % ANGLES.length];
  const cta = AUDIENCES.find((x) => x.id === (slug === "leaders" ? "teaching" : "transformation"))!;

  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">
          <Link href="/work" className="hover:underline">
            {CORE_QUESTION}
          </Link>{" "}
          · {i + 1} of {ANGLES.length}
        </p>
        <PageTitle title={a.titleLead} accent={a.titleAccent} />

        {slug === "governing" && (
          <p className="u-measure mt-8 border-l-2 border-rule-strong pl-5 font-serif text-xl italic leading-snug text-ink dark:border-rule-dk dark:text-ink-dk">
            Your company knows exactly who is allowed to approve a &pound;2m payment. It has no answer for the
            AI&nbsp;agent that just raised one.
          </p>
        )}

        <p className="u-lead u-measure mt-7">{a.intro}</p>
      </header>

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <p className="u-eyebrow">The view behind it</p>
        <div className="mt-6">
          <IdeaCard n={a.idea} />
        </div>
      </section>

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <p className="u-eyebrow">The work</p>
        {a.pieces.length > 0 ? (
          <RowList className="mt-6">
            {a.pieces.map((p) => (
              <RowLink key={p.href} href={p.href} kind={p.kind} title={p.title} note={p.note} />
            ))}
          </RowList>
        ) : (
          <p className="u-sans mt-6 text-sm text-ink-muted dark:text-ink-muted-dk">Coming soon.</p>
        )}
        {slug === "leaders" && (
          <Link href="/cases" className="u-link u-sans mt-4 inline-block text-sm font-semibold">
            How the teaching cases work &rarr;
          </Link>
        )}
        {a.placeholder && (
          <p className="u-sans mt-6 text-sm text-ink-muted dark:text-ink-muted-dk">{a.placeholder}</p>
        )}
      </section>

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="u-sans text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dk">
              {cta.who}
            </p>
            <Link href={`/contact#${cta.id}`} className="u-link mt-1 inline-block text-lg font-semibold">
              {cta.ask} &rarr;
            </Link>
          </div>
          <div className="sm:text-right">
            <p className="u-sans text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dk">
              Next question
            </p>
            <Link href={anglePath(next.slug)} className="u-link mt-1 inline-block text-lg font-semibold">
              {next.question} &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
