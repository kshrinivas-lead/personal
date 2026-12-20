import type { Metadata } from "next";
import Link from "next/link";

/* /writing used to index the site's work by type. The work is now grouped
   by question at /work, so this address forwards there. A static export has
   no server redirects: a meta refresh plus a one-line script do the job, the
   canonical points search engines at /work, and the link is there for anyone
   whose browser does neither. /writing/inside-the-machine is unaffected. */
export const metadata: Metadata = {
  title: "The work has moved",
  alternates: { canonical: "/work" },
  robots: { index: false, follow: true },
};

export default function Writing() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
      <meta httpEquiv="refresh" content="0; url=/work/" />
      <script dangerouslySetInnerHTML={{ __html: 'location.replace("/work/")' }} />
      <p className="u-eyebrow">Writing</p>
      <p className="mt-4 text-lg text-ink-body dark:text-ink-body-dk">
        All the writing now lives in{" "}
        <Link href="/work" className="u-link">
          The work
        </Link>
        , grouped by the question each piece answers.
      </p>
    </div>
  );
}
