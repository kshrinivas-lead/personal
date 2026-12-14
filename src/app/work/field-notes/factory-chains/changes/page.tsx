import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import {
  BASE_PATH,
  BOOK_TITLE,
  CHANGES,
  OG_IMAGE,
  chapterPath,
  formatDate,
  getChapter,
} from "@/content/factory-chains/contents";
import { Breadcrumb, HUB_CRUMB } from "@/components/factory-chains/Parts";

export const metadata: Metadata = pageMetadata({
  path: `${BASE_PATH}/changes`,
  title: `Change log — ${BOOK_TITLE}`,
  description: "Every correction and new chapter in the factory reference, with the date it was made.",
  image: OG_IMAGE,
});

export default function Changes() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-8 sm:px-8">
      <header className="pt-12 pb-8 sm:pt-16">
        <Breadcrumb trail={[HUB_CRUMB, { label: "Change log" }]} />
        <h1 className="mt-8 text-3xl font-semibold sm:text-4xl">Change log</h1>
        <p className="u-measure mt-4 text-lg italic text-ink-body dark:text-ink-body-dk">
          Corrections and new chapters, newest first.
        </p>
      </header>

      <ol className="border-t border-rule dark:border-rule-dk">
        {CHANGES.map((ch, i) => {
          const c = ch.slug ? getChapter(ch.slug) : null;
          return (
            <li
              key={i}
              className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 dark:border-rule-dk"
            >
              <time dateTime={ch.date} className="u-sans text-sm text-ink-muted dark:text-ink-muted-dk">
                {formatDate(ch.date)}
              </time>
              <p className="text-ink-body dark:text-ink-body-dk">
                {c && (
                  <>
                    <Link href={chapterPath(c.slug)} className="u-link font-semibold">
                      {c.title}
                    </Link>
                    {": "}
                  </>
                )}
                {ch.text}
              </p>
            </li>
          );
        })}
      </ol>

      <p className="u-sans mt-12 text-sm">
        <Link href={BASE_PATH} className="u-link">
          ← Back to {BOOK_TITLE}
        </Link>
      </p>
    </article>
  );
}
