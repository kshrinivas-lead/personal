import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { IDEAS, POV_ACCENT, POV_HEADLINE, POV_INTRO } from "@/content/point-of-view";

export const metadata: Metadata = pageMetadata({
  path: "/point-of-view",
  title: "Point of view — Shrinivas Kulkarni",
  description:
    "Four views on AI in organisations: an idea isn't finished until it's practical, reliability sits outside the model, the bottleneck is the organisation, and the second-order effects deserve an honest conversation.",
  type: "website",
});

export default function PointOfView() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-10 sm:pt-24 sm:pb-14">
        <p className="u-eyebrow">Point of view</p>
        <PageTitle title={POV_HEADLINE} accent={POV_ACCENT} />
        <p className="u-lead mt-7">{POV_INTRO}</p>
      </header>

      <div className="grid gap-5 pb-8">
        {IDEAS.map((idea) => (
          <section
            key={idea.n}
            aria-labelledby={`idea-${idea.n}`}
            className="flex flex-col rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk"
          >
            <p className="u-eyebrow">{idea.n}</p>
            <h2 id={`idea-${idea.n}`} className="mt-2 text-xl font-semibold leading-snug">
              {idea.title}
            </h2>

            <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-body dark:text-ink-body-dk">{idea.summary}</p>

            <div className="mt-5 mb-5 border-l-2 border-rule-strong pl-4 dark:border-rule-dk">
              <p className="u-sans text-[11px] font-semibold uppercase tracking-widest text-ink-muted dark:text-ink-muted-dk">
                The strongest objection
              </p>
              <p className="mt-1 text-[0.95rem] italic text-ink-muted dark:text-ink-muted-dk">{idea.objectionShort}</p>
            </div>

            <details className="group mt-auto border-t border-rule pt-4 dark:border-rule-dk">
              <summary className="u-sans cursor-pointer list-none text-sm font-semibold text-ink dark:text-ink-dk [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Read the full argument +</span>
                <span className="hidden group-open:inline">Hide the full argument −</span>
              </summary>
              <div className="u-prose mt-4 space-y-[1.15rem] text-[1rem] text-ink-body dark:text-ink-body-dk">
                {idea.body}
                <p className="text-[0.95rem] italic text-ink-muted dark:text-ink-muted-dk">
                  <span className="u-sans not-italic text-[11px] font-semibold uppercase tracking-widest">
                    Objection in full:{" "}
                  </span>
                  {idea.objection}
                </p>
              </div>
            </details>
          </section>
        ))}
      </div>
    </div>
  );
}
