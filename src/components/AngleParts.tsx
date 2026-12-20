import Link from "next/link";
import { IDEAS } from "@/content/point-of-view";
import { RowLink, RowList } from "@/components/RowLink";
import type { Angle } from "@/content/angles";

/* One Point of View essay, shown compactly: the view, then the strongest
   objection to it, then a link to the full argument. The text comes straight
   from content/point-of-view.tsx; nothing is rewritten here. */
export function IdeaCard({ n, compact = false }: { n: string; compact?: boolean }) {
  const idea = IDEAS.find((i) => i.n === n);
  if (!idea) return null;
  return (
    <div className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
      <p className="u-eyebrow">Point of view · {idea.n}</p>
      <p className={`mt-2 font-semibold leading-snug text-ink dark:text-ink-dk ${compact ? "text-lg" : "text-xl"}`}>
        {idea.title}
      </p>
      {!compact && (
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-body dark:text-ink-body-dk">{idea.summary}</p>
      )}
      <div className="mt-4 mb-5 border-l-2 border-rule-strong pl-4 dark:border-rule-dk">
        <p className="u-sans text-[11px] font-semibold uppercase tracking-widest text-ink-muted dark:text-ink-muted-dk">
          The strongest objection
        </p>
        <p className="mt-1 text-[0.95rem] italic text-ink-muted dark:text-ink-muted-dk">{idea.objectionShort}</p>
      </div>
      <Link
        href={`/point-of-view#idea-${idea.n}`}
        className="u-link u-sans mt-auto self-start text-sm font-semibold"
      >
        Read the full argument &rarr;
      </Link>
    </div>
  );
}

/* A card for one angle: its question, a sentence, and its pieces. */
export function AngleCard({ angle, index }: { angle: Angle; index: number }) {
  return (
    <div className="flex flex-col">
      <p className="u-eyebrow">
        {String(index + 1).padStart(2, "0")} · {angle.name}
      </p>
      <h3 className="mt-2 text-xl font-semibold leading-snug sm:text-[1.4rem]">
        <Link href={`/work/${angle.slug}`} className="hover:underline hover:decoration-rule-strong hover:underline-offset-4">
          {angle.question}
        </Link>
      </h3>
      <p className="mt-2 mb-5 text-[0.95rem] text-ink-muted dark:text-ink-muted-dk">{angle.blurb}</p>
      <RowList>
        {angle.pieces.map((p) => (
          <RowLink key={p.href} href={p.href} kind={p.kind} title={p.title} />
        ))}
      </RowList>
      <Link href={`/work/${angle.slug}`} className="u-link u-sans mt-3 self-start text-sm">
        More on {angle.name.toLowerCase()}
      </Link>
    </div>
  );
}

/* Who the site is for, and what each reader can ask for. Each block is a
   link to the matching part of /contact. */
export const AUDIENCES = [
  {
    id: "transformation",
    who: "Founders and CTOs",
    ask: "Get in touch about a transformation",
    body: "If AI is changing the work in your organisation and you want to change the organisation with it: readiness, governance or structure.",
  },
  {
    id: "teaching",
    who: "Colleges and educators",
    ask: "Invite me to teach or speak",
    body: "Lectures, sessions and teaching cases on enterprise AI, governance and why transformation programmes fail for reasons that have nothing to do with the technology.",
  },
  {
    id: "advising",
    who: "Investors",
    ask: "Ask me to advise or speak",
    body: "On whether an organisation is ready for the AI it is buying.",
  },
];

export function AudienceCTAs({ heading = "Work with me" }: { heading?: string }) {
  return (
    <div>
      <p className="u-eyebrow">{heading}</p>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {AUDIENCES.map((a, i) => (
          <Link
            key={a.id}
            href={`/contact#${a.id}`}
            className={`group flex flex-col rounded-lg border p-6 transition-colors ${
              i === 0
                ? "border-ink bg-paper-raised dark:border-ink-dk dark:bg-paper-raised-dk"
                : "border-rule hover:border-ink dark:border-rule-dk dark:hover:border-ink-dk"
            }`}
          >
            <p className="u-sans text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dk">
              {a.who}
            </p>
            <p className="mt-2 text-lg font-semibold leading-snug text-ink dark:text-ink-dk">{a.ask}</p>
            <p className="mt-2 text-[0.92rem] text-ink-body dark:text-ink-body-dk">{a.body}</p>
            <span className="u-sans mt-auto pt-4 text-sm font-semibold text-ink dark:text-ink-dk">
              Write to me{" "}
              <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
