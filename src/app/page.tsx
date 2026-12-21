import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_TITLE, pageMetadata } from "@/lib/metadata";
import { ANGLES, CORE_QUESTION } from "@/content/angles";
import { IDEAS } from "@/content/point-of-view";
import { JsonLd, personJsonLd } from "@/components/JsonLd";
import { AngleCard, AudienceCTAs, IdeaCard } from "@/components/AngleParts";
import { TEACHING_ARTICLE } from "@/content/teaching";

/* The home page names its own address; the layout deliberately does not
   (see layout.tsx). */
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  type: "website",
});

export default function Home() {
  return (
    <div>
      <JsonLd data={personJsonLd} />

      {/* ---- Hero: a big argument, then the person ----------------------- */}
      <section className="mx-auto max-w-5xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
        <p className="u-eyebrow">Hard questions · Real experiments · Practical answers</p>

        <h1 className="u-display mt-6 text-[2.4rem] leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]">
          What must an organisation become{" "}
          <span className="font-serif font-normal italic tracking-[-0.01em] text-ink-muted dark:text-ink-muted-dk">
            when AI can do the&nbsp;work?
          </span>
        </h1>

        <p className="mt-8 max-w-[40rem] text-xl font-semibold leading-snug text-ink sm:text-2xl dark:text-ink-dk">
          I ask the question everyone is avoiding, then build something to test the answer.
        </p>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div>
            <p className="max-w-[36rem] text-lg text-ink-body sm:text-xl dark:text-ink-body-dk">
              My work is deliberate. I take one hard question at a time and look
              at it from every side: the builder&rsquo;s, the operator&rsquo;s,
              the person whose work will change. Then I share all of it, the
              reasoning as well as the answer.
            </p>

            <div className="u-sans mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#questions"
                className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk"
              >
                The four questions <span aria-hidden="true">&darr;</span>
              </a>
              <Link href="/contact#transformation" className="u-link text-sm font-semibold">
                Get in touch about a transformation
              </Link>
            </div>
          </div>

          {/* Bio card. The portrait is a head-and-shoulders crop of
              shrinivas-kulkarni.jpg, made for this 80px circle. */}
          <aside className="u-sans flex items-start gap-4 self-start border-t border-ink pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0 dark:border-ink-dk">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimised */}
            <img
              src="/shrinivas-kulkarni-portrait.jpg"
              alt="Shrinivas Kulkarni"
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-rule dark:ring-rule-dk"
            />
            <div>
              <p className="font-semibold text-ink dark:text-ink-dk">Shrinivas Kulkarni</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted dark:text-ink-muted-dk">
                Twenty-six years in enterprise technology. Business Head, AI.{" "}
                <Link href={TEACHING_ARTICLE.path} className="u-link text-ink-muted dark:text-ink-muted-dk">
                  Former visiting faculty, Symbiosis
                </Link>
                . Stanford LEAD. MBA (Strategy).
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* ---- Point of view: the proof of the hard questions -------------- */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="u-eyebrow">Point of view</p>
          <h2 className="u-display mt-3 text-3xl leading-[1.1] sm:text-[2.5rem]">
            Four views,{" "}
            <span className="font-serif font-normal italic tracking-normal text-ink-muted dark:text-ink-muted-dk">
              and the strongest objection to each.
            </span>
          </h2>
          <p className="mt-4 max-w-[38rem] text-ink-body dark:text-ink-body-dk">
            Views, not predictions. Seeing the other side is part of the point.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {IDEAS.map((idea) => (
              <IdeaCard key={idea.n} n={idea.n} compact />
            ))}
          </div>

          <Link href="/point-of-view" className="u-link u-sans mt-8 inline-block text-sm font-semibold">
            Read all four, with the full objections &rarr;
          </Link>
        </div>
      </section>

      {/* ---- The four questions ------------------------------------------- */}
      <section id="questions" className="scroll-mt-6 border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="u-eyebrow">The work</p>
          <h2 className="u-display mt-3 text-3xl leading-[1.1] sm:text-[2.5rem]">
            One question, four sides.{" "}
            <span className="font-serif font-normal italic tracking-normal text-ink-muted dark:text-ink-muted-dk">
              All of it open.
            </span>
          </h2>
          <p className="mt-4 max-w-[38rem] text-ink-body dark:text-ink-body-dk">
            {CORE_QUESTION} Each angle asks a harder question of its own, and
            each has something built to test the answer.
          </p>

          <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
            {ANGLES.map((a, i) => (
              <AngleCard key={a.slug} angle={a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- Latest: one piece gets the spotlight ------------------------ */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="u-eyebrow">Latest</p>

          <Link
            href="/work/field-notes/factory-chains"
            className="group mt-5 grid gap-6 rounded-lg border border-rule bg-paper-raised p-7 transition-colors hover:border-ink sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end dark:border-rule-dk dark:bg-paper-raised-dk dark:hover:border-ink-dk"
          >
            <div>
              <p className="u-eyebrow">Reorganising · Working reference</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                The Factory as a System of Chains
              </h2>
              <p className="mt-4 max-w-[38rem] text-ink-body dark:text-ink-body-dk">
                How an Indian automotive or auto-component plant runs: fifteen
                chapters on its process chains, how each one hands over to the
                next, and where things usually go wrong.
              </p>
            </div>
            <span className="u-sans inline-flex items-center gap-2 text-sm font-semibold text-ink dark:text-ink-dk">
              Read the reference
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ---- Who it is for -------------------------------------------------- */}
      <section className="border-t border-rule dark:border-rule-dk">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <AudienceCTAs />
        </div>
      </section>
    </div>
  );
}
