import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { RowLink, RowList } from "@/components/RowLink";
import { GROUNDED_PUBLISHED } from "@/config";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work: AI Readiness Framework, Toolkit and Field Notes",
  description:
    "Grounded, an open AI investment readiness framework with a free toolkit, and field notes on how industries such as Indian auto manufacturing actually run.",
  type: "website",
});

export default function Work() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">Work</p>
        <PageTitle title="What I build," accent="and what I learn while building it." />
      </header>

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <p className="u-eyebrow">Grounded</p>
        <p className="u-measure mt-3 text-ink-body dark:text-ink-body-dk">
          An open diagnostic for testing whether an organisation is ready for
          the AI investment in front of it.
        </p>
        {GROUNDED_PUBLISHED ? (
          <RowList className="mt-6">
            <RowLink href="/grounded" kind="Concept note" title="Grounded — the framework" />
            <RowLink href="/grounded/toolkit" kind="Practice toolkit" title="The toolkit" />
          </RowList>
        ) : (
          <p className="u-sans mt-6 text-sm text-ink-muted dark:text-ink-muted-dk">
            Coming soon.
          </p>
        )}
      </section>

      <section className="border-t border-rule py-10 sm:py-12 dark:border-rule-dk">
        <p className="u-eyebrow">Field Notes</p>
        <p className="u-measure mt-3 text-ink-body dark:text-ink-body-dk">
          Working notes from understanding how a domain actually runs. Reference
          material, not argument.
        </p>
        <RowList className="mt-6">
          <RowLink
            href="/work/field-notes/factory-process-map"
            kind="Interactive map · Indian auto plants"
            title="How a factory runs, on one page"
          />
          <RowLink
            href="/work/field-notes/factory-chains"
            kind="Working reference · 15 chapters and a PDF"
            title="The Factory as a System of Chains"
          />
        </RowList>
      </section>
    </div>
  );
}
