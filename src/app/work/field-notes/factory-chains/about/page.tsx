import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/config";
import { DownloadLink } from "@/components/grounded/DownloadLink";
import { BASE_PATH, BOOK_TITLE, OG_IMAGE, PDF } from "@/content/factory-chains/contents";
import { Breadcrumb, HUB_CRUMB } from "@/components/factory-chains/Parts";

export const metadata: Metadata = pageMetadata({
  path: `${BASE_PATH}/about`,
  title: `About this reference — ${BOOK_TITLE}`,
  description:
    "How the factory reference was compiled with Claude, why it is a working model rather than a source of record, how to cite it and how to send corrections.",
  image: OG_IMAGE,
});

const H2 = "mt-12 text-2xl font-semibold";

export default function About() {
  return (
    <article className="mx-auto max-w-5xl *:max-w-3xl px-5 pb-8 sm:px-8">
      <header className="pt-12 pb-8 sm:pt-16">
        <Breadcrumb trail={[HUB_CRUMB, { label: "About this reference" }]} />
        <h1 className="mt-8 u-display text-[2.1rem] sm:text-5xl">About this reference</h1>
      </header>

      <div className="u-prose u-measure fc-prose text-ink-body dark:text-ink-body-dk">
        <p>
          This reference describes how a typical Indian automotive or auto-component plant runs: its process
          chains, how they hand over to each other, and where things usually go wrong.
        </p>
        <p>
          It was compiled through extended conversations with Claude, an AI assistant made by Anthropic, drawing
          on Claude’s research and on our own understanding of the sector. It was not built from the records of any
          particular plant, and it has not yet been reviewed by plant practitioners. It carries no citations, so
          treat it as a working model, not a source of record.
        </p>
        <p>
          No company runs exactly these flows. How a plant arranges its work reflects its customers, systems, size
          and culture, so every plant will differ from this picture in places. Tax, labour and licensing rules
          change often; confirm them with specialists before acting.
        </p>
        <p>
          The reference will grow. New chapters and corrections are listed in the{" "}
          <Link href={`${BASE_PATH}/changes`}>change log</Link>, and each chapter shows when it was last updated.
          Corrections from people who work in plants are welcome at{" "}
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Correction: ${BOOK_TITLE}`)}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>

      <h2 className={H2}>Citing a section</h2>
      <div className="u-prose u-measure fc-prose mt-4 text-ink-body dark:text-ink-body-dk">
        <p>
          The web pages and the PDF use the same section numbers, so cite those (for example 5.7 or 13.3) and both
          editions will agree. The PDF keeps its page numbers; the web pages do not have them. Each section heading
          on the web also has its own link, such as{" "}
          <Link href={`${BASE_PATH}/order-to-cash#collection-and-deductions`}>
            5.7 Collection and deductions
          </Link>
          .
        </p>
      </div>

      <h2 className={H2}>The PDF edition</h2>
      <div className="u-prose u-measure fc-prose mt-4 text-ink-body dark:text-ink-body-dk">
        <p>
          The {PDF.edition} edition is a {PDF.pages}-page A4 document with the same text, tables and diagrams. It
          is dated, and it is not updated when a web chapter changes; the change log says what has moved on since.
        </p>
      </div>
      <p className="mt-6">
        <DownloadLink
          href={PDF.href}
          fileName={PDF.fileName}
          asset={PDF.asset}
          surface="article-page"
          className="u-sans u-link text-sm"
        >
          Download the PDF edition ({PDF.edition})
        </DownloadLink>
      </p>

      <p className="u-sans mt-12 text-sm">
        <Link href={BASE_PATH} className="u-link">
          ← Back to {BOOK_TITLE}
        </Link>
      </p>
    </article>
  );
}
