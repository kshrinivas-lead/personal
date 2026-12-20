import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/config";
import { AUDIENCES } from "@/components/AngleParts";

/* What each reader might write about. One address for all three. */
const DETAIL: Record<string, React.ReactNode> = {
  transformation: (
    <p>
      Write if AI is changing the work in your organisation and you want to
      change the organisation with it: an AI investment you are weighing, a
      governance problem you are stuck on, a structure that no longer fits, or
      an argument you want tested before you take it to your board.
    </p>
  ),
  teaching: (
    <p>
      I lecture and speak on enterprise AI, governance, and why transformation
      programmes fail for reasons that have nothing to do with the technology.
      The cases on this site are written to be taught, with discussion
      questions for classes and workshops.
    </p>
  ),
  advising: (
    <p>
      If you are backing a company&rsquo;s AI plans and want a second view on
      whether the organisation is ready for them, or a speaker for your
      portfolio, write.
    </p>
  ),
};

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Shrinivas Kulkarni",
  description:
    "Email Shrinivas Kulkarni about an AI transformation, an invitation to teach or speak, or advice on whether an organisation is ready for AI. No form, no booking widget.",
  type: "website",
});

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <section className="py-20 sm:py-28">
        <p className="u-eyebrow">Contact</p>

        <PageTitle
          title="No form, no booking widget."
          accent={
            /* Let a narrow screen break the address after the @, never
               inside a word. */
            <a href={`mailto:${CONTACT_EMAIL}`} className="u-link">
              {CONTACT_EMAIL.split("@")[0]}@<wbr />
              {CONTACT_EMAIL.split("@")[1]}
            </a>
          }
        />

        <div className="mt-12 space-y-10">
          {AUDIENCES.map((a) => (
            <section
              key={a.id}
              id={a.id}
              aria-labelledby={`${a.id}-h`}
              className="scroll-mt-6 border-t border-rule pt-8 dark:border-rule-dk"
            >
              <p className="u-sans text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dk">
                {a.who}
              </p>
              <h2 id={`${a.id}-h`} className="mt-2 text-xl font-semibold">
                {a.ask}
              </h2>
              <div className="u-prose u-measure mt-3 text-ink-body dark:text-ink-body-dk">
                {DETAIL[a.id]}
              </div>
            </section>
          ))}

          <section className="border-t border-rule pt-8 dark:border-rule-dk">
            <div className="u-prose u-measure text-ink-body dark:text-ink-body-dk">
              <p>
                And if you think something here is wrong, say so. That email is welcome
                too, and it is the kind I learn most from.
              </p>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
