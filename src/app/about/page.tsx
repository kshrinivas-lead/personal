import { PageTitle } from "@/components/PageTitle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { CONTACT_EMAIL, GROUNDED_PUBLISHED } from "@/config";
import { VisionDiagram } from "@/components/VisionDiagram";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Shrinivas Kulkarni — Enterprise AI, Organisations and Leadership",
  description:
    "Shrinivas Kulkarni: twenty-six years in enterprise technology, Business Head for AI, visiting faculty at Symbiosis, Stanford LEAD. Working on what an organisation must become when AI can do the work.",
  type: "website",
});

const TRAJECTORY = [
  {
    period: "Engineering",
    body: "Twenty-six years ago, writing software. The habit that survived from it: when something breaks, go one layer down. The bug is rarely where the symptom is.",
  },
  {
    period: "Architecture",
    body: "Designing systems large enough that the interesting failures stopped being technical. The constraint that decided the outcome was usually organisational, and it was usually written down nowhere.",
  },
  {
    period: "Enterprise AI leadership",
    body: "Business Head, AI. Close enough to the capital decisions to watch which AI investments work and which quietly do not — and to notice that the difference was almost never the model.",
  },
  {
    period: "The organisation question",
    body: "Where the work is now. AI can increasingly do the work; the harder question is what the organisation must become around it. Whether it is ready to start, who decides once AI acts, how the work should be organised and who will lead it. Governance is one strand of that. The question is why I built Grounded, and it is what I teach.",
  },
];

/** The vision statement, word for word, and what each part means in practice. */
const VISION =
  "My vision is to create growth mindsets through knowledge sharing because my passion lies in shaping better leaders, teams and organisations. I believe my strengths such as patience, perseverance, and learning along with my values empathy, being open-minded, and perspective taking will enable me to do so.";

const VISION_PARTS = [
  {
    label: "Growth mindsets through knowledge sharing",
    body: "I share the reasoning, not only the conclusion: the drafts, the dead ends and the objections I have not answered. A conclusion can be copied; the way of reaching it is what people grow with. That is why each point of view here carries the strongest objection to it, and why the working references are published in full.",
  },
  {
    label: "Better leaders, teams and organisations",
    body: "Not better technology. In twenty-six years the outcome has rarely been decided by the system. It has been decided by how people framed the problem, who owned the result and whether anyone learned from it.",
  },
  {
    label: "Strengths",
    body: "Patience, because hard questions need more than one pass. Perseverance, because the useful answer usually comes after the obvious one has failed. Learning, because I teach to find out where my own ideas break.",
  },
  {
    label: "Values",
    body: "Empathy: starting with the people who will live with a change, not the people who designed it. Open-mindedness: holding a view loosely enough to drop it when the evidence says so. Perspective taking: looking at a problem as the builder, the operator and the person whose work will change before deciding what the problem is.",
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">About</p>
        <PageTitle title="Twenty-six years," accent="one direction of travel." />
        <div className="u-prose u-lead mt-7">
          <p>
            I am Shrinivas Kulkarni. I work at the point where enterprise technology
            meets organisational reality — the place where large investments are made
            on foundations nobody checked.
          </p>
        </div>
      </header>

      <section aria-labelledby="vision" className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
        <h2 id="vision" className="text-xl font-semibold">Vision</h2>
        <blockquote className="u-measure mt-5 border-l-2 border-rule-strong pl-5 text-lg italic leading-relaxed text-ink dark:border-rule-dk dark:text-ink-dk">
          <p>{VISION}</p>
        </blockquote>
        <VisionDiagram />
        <dl className="mt-10 space-y-8">
          {VISION_PARTS.map((part) => (
            <div key={part.label} className="sm:flex sm:gap-8">
              <dt className="u-sans shrink-0 text-sm font-semibold uppercase tracking-wider text-ink-faint sm:w-52 sm:pt-1 dark:text-ink-muted-dk">
                {part.label}
              </dt>
              <dd className="u-measure mt-2 flex-1 text-ink-body sm:mt-0 dark:text-ink-body-dk">{part.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
        <ol className="space-y-10">
          {TRAJECTORY.map((stage) => (
            <li key={stage.period} className="sm:flex sm:gap-8">
              <h2 className="u-sans shrink-0 text-sm font-semibold uppercase tracking-wider text-ink-faint sm:w-52 sm:pt-1 dark:text-ink-muted-dk">
                {stage.period}
              </h2>
              <p className="u-measure mt-2 flex-1 text-ink-body sm:mt-0 dark:text-ink-body-dk">
                {stage.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
        <h2 className="text-xl font-semibold">Also</h2>
        <ul className="u-measure mt-4 space-y-2 text-ink-body dark:text-ink-body-dk">
          <li>
            Visiting faculty at Symbiosis University.{" "}
            <Link href="/contact#teaching" className="u-link">
              Invite me to teach or speak
            </Link>
            .
          </li>
          <li>Stanford LEAD. MBA (Strategy).</li>
          <li>
            Author of{" "}
            {GROUNDED_PUBLISHED ? (
              <Link href="/grounded" className="u-link italic">
                Grounded
              </Link>
            ) : (
              <span className="italic">Grounded</span>
            )}{" "}
            — an open framework for testing
            AI investment readiness, published for comment.
          </li>
        </ul>

        <p className="u-measure mt-8 text-ink-body dark:text-ink-body-dk">
          The teaching is not decoration. Most of what I think gets tested first by
          trying to explain it to someone who has no reason to be polite about it.
        </p>

        <p className="mt-8">
          <a href={`mailto:${CONTACT_EMAIL}`} className="u-link">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </div>
  );
}
