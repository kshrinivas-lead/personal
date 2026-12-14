import Link from "next/link";
import {
  BASE_PATH,
  BOOK_TITLE,
  CHAPTERS,
  type Chapter,
  chapterPath,
  formatDate,
  isNew,
  neighbours,
} from "@/content/factory-chains/contents";
import type { Section } from "@/content/factory-chains/load";

/*
 * Pieces shared by the hub, the chapter template and the About and change-log
 * pages. All server components: nothing here ships JavaScript.
 */

const MUTED = "text-ink-muted dark:text-ink-muted-dk";

/* ---- Breadcrumb --------------------------------------------------------- */

export function Breadcrumb({ trail }: { trail: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className={`u-sans text-sm ${MUTED}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((t, i) => (
          <li key={t.label} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {t.href ? (
              <Link href={t.href} className="u-link">
                {t.label}
              </Link>
            ) : (
              <span aria-current="page">{t.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const HUB_CRUMB = { href: BASE_PATH, label: "Factory reference" };

/* ---- The one-line note under every title -------------------------------- */

export function ReferenceNote() {
  return (
    <p className={`u-sans mt-5 text-sm ${MUTED}`}>
      A working model of typical practice, compiled with Claude. Plants differ.{" "}
      <Link href={`${BASE_PATH}/about`} className="u-link">
        About this reference
      </Link>
    </p>
  );
}

export function NewChip() {
  return <span className="u-chip u-chip-pass">New</span>;
}

/* ---- Chapter header ----------------------------------------------------- */

export function ChapterHeader({
  c,
  minutes,
  minimap,
}: {
  c: Chapter;
  minutes: number;
  minimap: string | null;
}) {
  return (
    <header className="pt-12 pb-10 sm:pt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
      <div>
        <Breadcrumb trail={[HUB_CRUMB, { label: c.title }]} />
        <p className="u-eyebrow mt-8">{c.tag}</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{c.title}</h1>
        <p className="u-measure mt-4 text-lg italic text-ink-body dark:text-ink-body-dk">{c.lead}</p>
        <ReferenceNote />
        <p className={`u-sans mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${MUTED}`}>
          <span>{minutes} min read</span>
          <span aria-hidden="true">·</span>
          <span>
            Last updated <time dateTime={c.updated}>{formatDate(c.updated)}</time>
          </span>
          {isNew(c) && <NewChip />}
        </p>
      </div>
      {minimap && (
        <div className="fc-minimap mt-8 lg:mt-2">
          <div className="fc-figscroll" dangerouslySetInnerHTML={{ __html: minimap }} />
        </div>
      )}
    </header>
  );
}

/* ---- On-page contents --------------------------------------------------- */

function SectionLinks({ sections }: { sections: Section[] }) {
  return (
    <ol className="u-sans text-sm leading-snug">
      {sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>
            <span className="fc-num">{s.num}</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Phones and tablets: a collapsible list at the top of the chapter. */
export function ContentsMobile({ sections }: { sections: Section[] }) {
  return (
    <details className="fc-toc fc-toc-mobile mb-10 rounded border border-rule bg-paper-raised px-4 py-3 lg:hidden dark:border-rule-dk dark:bg-paper-raised-dk">
      <summary className="u-sans text-sm font-semibold text-ink dark:text-ink-dk">
        In this chapter <span className={`font-normal ${MUTED}`}>· {sections.length} sections</span>
      </summary>
      <nav aria-label="In this chapter" className="mt-3 border-t border-rule pt-2 dark:border-rule-dk">
        <SectionLinks sections={sections} />
      </nav>
    </details>
  );
}

/** Wide screens: a sticky list beside the text. */
export function ContentsSidebar({ sections }: { sections: Section[] }) {
  return (
    <nav aria-label="In this chapter" className="fc-toc hidden lg:block">
      <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-2">
        <p className="u-eyebrow mb-3">In this chapter</p>
        <SectionLinks sections={sections} />
      </div>
    </nav>
  );
}

/* ---- Chapter ending ----------------------------------------------------- */

function ChapterLink({ c, className }: { c: Chapter; className?: string }) {
  return (
    <Link href={chapterPath(c.slug)} className={className}>
      {c.title}
    </Link>
  );
}

export function ChapterEnd({ c }: { c: Chapter }) {
  const connected = c.connects.map((s) => CHAPTERS.find((x) => x.slug === s)!).filter(Boolean);
  const { prev, next } = neighbours(c.slug);

  return (
    <footer className="mt-16 border-t border-rule pt-10 dark:border-rule-dk">
      {connected.length > 0 && (
        <section aria-labelledby="connects-to">
          <h2 id="connects-to" className="text-xl font-semibold">
            Connects to
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {connected.map((x) => (
              <li key={x.slug}>
                <ChapterLink c={x} className="fc-chip" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="Previous and next chapters" className="mt-10 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={chapterPath(prev.slug)}
            className="group rounded border border-rule p-4 hover:border-ink dark:border-rule-dk dark:hover:border-ink-dk"
          >
            <span className="u-eyebrow block">← Previous · Chapter {prev.n}</span>
            <span className="mt-1 block font-semibold text-ink dark:text-ink-dk">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={chapterPath(next.slug)}
            className="rounded border border-rule p-4 text-right hover:border-ink sm:col-start-2 dark:border-rule-dk dark:hover:border-ink-dk"
          >
            <span className="u-eyebrow block">Next · Chapter {next.n} →</span>
            <span className="mt-1 block font-semibold text-ink dark:text-ink-dk">{next.title}</span>
          </Link>
        )}
      </nav>

      <p className="u-sans mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <Link href={`${BASE_PATH}/#factory-map`} className="u-link">
          Back to the factory map
        </Link>
        <Link href={`${BASE_PATH}/#contents`} className="u-link">
          All chapters of {BOOK_TITLE}
        </Link>
      </p>
    </footer>
  );
}
