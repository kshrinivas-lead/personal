import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { MapFrame } from "@/components/MapFrame";

const MAP_SRC = "/field-notes/factory-process-map.html";

export const metadata: Metadata = pageMetadata({
  path: "/work/field-notes/factory-process-map",
  title: "Factory Process Map: How an Indian Auto Plant Runs, on One Page",
  description:
    "An interactive map of the ten processes around a factory's shop floor, from order-to-cash to procure-to-pay, with what is specific to Indian auto plants.",
});

export default function FactoryProcessMap() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="pt-16 pb-8 sm:pt-24 sm:pb-10">
        <p className="u-eyebrow">Field Notes</p>
        <PageTitle wide title="How a factory runs," accent="on one page." />
        <p className="u-lead mt-7">
          A first step in understanding the domain before automating it.
        </p>
        <p className="u-sans mt-4 text-sm">
          <Link href="/work/reorganising" className="u-link">
            &larr; Reorganising
          </Link>
          <span className="mx-3 text-ink-muted dark:text-ink-muted-dk">·</span>
          <a href={MAP_SRC} className="u-link">
            Open full page
          </a>
          <span className="mx-3 text-ink-muted dark:text-ink-muted-dk">·</span>
          <Link href="/work/field-notes/factory-chains" className="u-link">
            Read the full reference: The Factory as a System of Chains
          </Link>
        </p>
      </header>

      <MapFrame src={MAP_SRC} title="Interactive map of factory processes" />
    </div>
  );
}
