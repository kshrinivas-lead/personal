import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/config";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Shrinivas Kulkarni",
  description:
    "Email Shrinivas Kulkarni about AI governance, AI investment readiness, the Grounded framework or anything else on this site. No form, no booking widget.",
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

        <div className="u-prose u-measure mt-8 text-ink-body dark:text-ink-body-dk">
          <p>
            Write if you have an AI investment you are
            weighing, a governance problem you are stuck on, a room you would like
            me to speak to — or an argument you want tested before you take it to
            your board.
          </p>
          <p>
            And if you think something here is wrong, say so. That email is welcome
            too, and it is the kind I learn most from.
          </p>
          <p>
            I lecture and speak on enterprise AI, governance, and why transformation
            programmes fail for reasons that have nothing to do with the technology.
            Same address.
          </p>
        </div>
      </section>
    </div>
  );
}
