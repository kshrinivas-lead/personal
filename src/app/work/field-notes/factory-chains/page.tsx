import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/config";
import { JsonLd, PERSON } from "@/components/JsonLd";
import { DownloadLink } from "@/components/grounded/DownloadLink";
import {
  BASE_PATH,
  BOOK_TITLE,
  CHAPTERS,
  GROUPS,
  MAP_PAGE,
  OG_IMAGE,
  PDF,
  PUBLISHED,
  chapterPath,
  formatDate,
  isNew,
  lastUpdated,
} from "@/content/factory-chains/contents";
import { loadFront } from "@/content/factory-chains/load";
import { Breadcrumb, NewChip, ReferenceNote } from "@/components/factory-chains/Parts";

/*
 * The hub. Its text is the book's own front matter (cover, map page and
 * contents page), carried across verbatim; only the page numbers are gone.
 */

const DESCRIPTION =
  "A working reference on how the processes of an Indian automotive and auto-component plant work today, and how each one hands over to the next. Fifteen chapters, a factory map and a PDF edition.";

export const metadata: Metadata = pageMetadata({
  path: BASE_PATH,
  title: `How an Indian Auto Plant Works: ${BOOK_TITLE}`,
  description: DESCRIPTION,
  image: OG_IMAGE,
});

const BUTTON =
  "u-sans inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk";

const GROUP_COLOURS: Record<string, string> = {
  "Commercial backbone": "#b35f00",
  "Shop-floor support": "#1a6a99",
  "Enabling functions": "#5e6391",
};

function Section({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="scroll-mt-6 border-t border-rule py-12 sm:py-14 dark:border-rule-dk"
    >
      {children}
    </section>
  );
}

export default function FactoryChainsHub() {
  const map = loadFront("factory-map");
  const updated = lastUpdated();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      PERSON,
      {
        "@type": "Book",
        name: BOOK_TITLE,
        description: DESCRIPTION,
        url: `${SITE_URL}${BASE_PATH}/`,
        author: { "@id": `${SITE_URL}/#person` },
        datePublished: PUBLISHED,
        dateModified: updated,
        inLanguage: "en-GB",
        numberOfPages: PDF.pages,
        isAccessibleForFree: true,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <JsonLd data={jsonLd} />

      <header className="pt-12 pb-10 sm:pt-16">
        <Breadcrumb
          trail={[
            { href: "/work/reorganising", label: "Reorganising" },
            { label: "Field Notes" },
            { label: "Factory reference" },
          ]}
        />
        <p className="u-eyebrow mt-8">Field Notes · Working reference · {PDF.edition}</p>
        <PageTitle wide className="mt-4" title="The Factory" accent="as a System of Chains." />
        <p className="u-lead mt-7">
          How the processes of an Indian automotive and auto-component plant work today, and how each one
          hands over to the next.
        </p>
        <ReferenceNote />
        <p className="u-sans mt-3 text-sm text-ink-muted dark:text-ink-muted-dk">
          {CHAPTERS.length} chapters · Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>

        <p className="u-sans mt-6 text-sm">
          <Link href={MAP_PAGE} className="u-link">
            The interactive one-page map
          </Link>
        </p>
      </header>

      <Section>
        <div className="u-prose u-measure text-ink-body dark:text-ink-body-dk">
          <p>
            A factory is not one process. It is about ten connected chains around the shop floor: buying,
            planning, making, storing, checking, maintaining, engineering, selling, accounting, employing and
            keeping the plant safe and licensed. Each chain has its own triggers, documents, owners and rules.
            Most of the cost and delay sits where one hands over to another.
          </p>
          <p>
            This book starts from a map of the whole factory. Select any part of the map to go to the chain, or
            chains, that run through it. Each chapter explains how things typically happen now, what is fixed by
            law or standard, what changes from plant to plant, and where it usually goes wrong.
          </p>
        </div>
        <p className="fc-box mt-8">
          Written for people who need to understand a plant before changing it: operations leaders, finance and
          supply-chain managers, systems and process designers, and anyone new to automotive manufacturing in
          India.
        </p>
      </Section>

      <Section id="factory-map">
        <h2 id="factory-map-title" className="text-2xl font-semibold sm:text-[1.75rem]">
          The factory map
        </h2>
        <p className="u-measure mt-5 text-ink-body dark:text-ink-body-dk">
          Production execution sits at the centre because everything else exists to feed it, check it or settle
          it. Select any box (or click a number on a chapter page) to go to that part of the factory. Lines show
          the hand-offs between chains; the full list is in chapter 12.
        </p>
        <div className="mx-auto mt-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: map }} />
        <ul className="u-sans mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-body dark:text-ink-body-dk">
          {Object.entries(GROUP_COLOURS).map(([name, colour]) => (
            <li key={name}>
              <span className="fc-swatch" style={{ background: colour }} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
        <p className="u-measure mt-6 text-base text-ink-body dark:text-ink-body-dk">
          The chapters on the three groups differ in role. The <b className="font-semibold">commercial backbone</b>{" "}
          moves money and material in and out. The <b className="font-semibold">shop-floor support</b> chains keep
          the line running and sound. The <b className="font-semibold">enabling functions</b> define what is made,
          record what happened, supply people and keep the plant licensed to operate.
        </p>
        <p className="fc-box mt-6">
          <b>How each chapter is organised.</b> What the area does, in brief; the chains inside it, with a diagram;
          how things typically happen now, stage by stage; what is fixed by law or standard and what varies; where
          it commonly goes wrong; and a final table of connections to the other chains, each of which is a link to
          that chapter.
        </p>
      </Section>

      <Section id="contents">
        <h2 id="contents-title" className="text-2xl font-semibold sm:text-[1.75rem]">
          Contents
        </h2>
        <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {GROUPS.map((g) => {
            const chapters = CHAPTERS.filter((c) => c.group === g.key);
            return (
              <section key={g.key} aria-labelledby={`group-${g.key}`}>
                <h3 id={`group-${g.key}`} className="u-eyebrow">
                  {g.title}
                </h3>
                <ol className="mt-3 border-t border-rule dark:border-rule-dk">
                  {chapters.map((c) => (
                    <li key={c.slug} className="flex gap-4 border-b border-rule py-3 dark:border-rule-dk">
                      <span className="u-sans w-6 shrink-0 pt-0.5 text-sm font-semibold text-ink-muted tabular-nums dark:text-ink-muted-dk">
                        {c.n}
                      </span>
                      <div>
                        <Link href={chapterPath(c.slug)} className="u-link font-semibold">
                          {c.title}
                        </Link>
                        {isNew(c) && (
                          <span className="ml-2">
                            <NewChip />
                          </span>
                        )}
                        <p className="u-sans mt-1 text-sm text-ink-muted dark:text-ink-muted-dk">{c.blurb}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        <p className="fc-box mt-12">
          <b>Ways to read this book.</b> New to the sector: read chapters 1, 2, 3 and 5 in order, then chapter 12.
          Finance or audit: chapters 3, 5, 9 and 13. Operations: chapters 1, 2, 4, 6 and 7. Process or systems
          design: chapter 12 first, then the chapter for the area you are working on.
        </p>
        <p className="u-sans u-measure mt-6 text-sm text-ink-muted dark:text-ink-muted-dk">
          Tax, labour and licensing thresholds and timelines change often. The book describes the logic and the
          typical position; confirm current rules with specialists before acting on them.
        </p>
      </Section>

      <Section id="pdf-edition">
        <h2 id="pdf-edition-title" className="text-2xl font-semibold sm:text-[1.75rem]">
          The PDF edition
        </h2>
        <p className="u-measure mt-4 text-ink-body dark:text-ink-body-dk">
          The same text, tables and diagrams as a dated {PDF.pages}-page A4 document. Section numbers match these
          pages; the change log lists anything corrected since.
        </p>
        <p className="mt-6">
          <DownloadLink href={PDF.href} fileName={PDF.fileName} asset={PDF.asset} surface="article-page" className={BUTTON}>
            Download the PDF edition ({PDF.pages} pages, {PDF.edition})
            <span aria-hidden="true">&darr;</span>
          </DownloadLink>
        </p>
      </Section>

      <Section>
        <ul className="u-sans flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <li>
            <Link href={`${BASE_PATH}/about`} className="u-link">
              About this reference
            </Link>
          </li>
          <li>
            <Link href={`${BASE_PATH}/changes`} className="u-link">
              Change log
            </Link>
          </li>
          <li>
            <Link href={MAP_PAGE} className="u-link">
              How a factory runs, on one page (interactive map)
            </Link>
          </li>
        </ul>
      </Section>
    </div>
  );
}
