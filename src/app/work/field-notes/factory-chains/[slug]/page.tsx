import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/config";
import { JsonLd, PERSON } from "@/components/JsonLd";
import {
  BOOK_TITLE,
  CHAPTERS,
  OG_IMAGE,
  PUBLISHED,
  chapterPath,
  getChapter,
  BASE_PATH,
} from "@/content/factory-chains/contents";
import { loadChapter } from "@/content/factory-chains/load";
import {
  ChapterEnd,
  ChapterHeader,
  ContentsMobile,
  ContentsSidebar,
} from "@/components/factory-chains/Parts";

/*
 * The one chapter template. Every chapter of the reference is this page with
 * a different entry from contents.ts and a different body fragment.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getChapter((await params).slug);
  return pageMetadata({
    path: chapterPath(c.slug),
    title: `${c.title} — ${BOOK_TITLE}`,
    description: `Chapter ${c.n}: ${c.lead}`,
    image: OG_IMAGE,
    imageAlt: `${BOOK_TITLE}: ${c.title}`,
  });
}

export default async function ChapterPage({ params }: Props) {
  const { slug } = await params;
  const c = getChapter(slug);
  const { body, minimap, sections, minutes } = loadChapter(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      PERSON,
      {
        "@type": "TechArticle",
        headline: c.title,
        description: c.lead,
        url: `${SITE_URL}${chapterPath(c.slug)}/`,
        datePublished: PUBLISHED,
        dateModified: c.updated,
        author: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@type": "Book", name: BOOK_TITLE, url: `${SITE_URL}${BASE_PATH}/` },
        position: c.n,
        inLanguage: "en-GB",
      },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-5 sm:px-8">
      <JsonLd data={jsonLd} />
      <ChapterHeader c={c} minutes={minutes} minimap={minimap} />

      <div className="border-t border-rule pt-10 dark:border-rule-dk lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <ContentsSidebar sections={sections} />
        <div className="min-w-0">
          <ContentsMobile sections={sections} />
          <div className="fc-body" dangerouslySetInnerHTML={{ __html: body }} />
          <ChapterEnd c={c} />
        </div>
      </div>
    </article>
  );
}
