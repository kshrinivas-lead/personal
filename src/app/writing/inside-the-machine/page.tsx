import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { SITE_URL } from "@/config";
import { JsonLd, PERSON } from "@/components/JsonLd";
import { DownloadLink } from "@/components/grounded/DownloadLink";
import { JourneyLoop, SuperpositionReaders } from "@/components/MachineDiagrams";

const PATH = "/writing/inside-the-machine";
const TITLE =
  "Inside the Machine: How Neural Networks Think, and Why We Still Can't Fully Explain Them";
const DESCRIPTION =
  "A free, plain-language handbook for business leaders on how AI language models work and why even their builders cannot fully explain them. 24 pages, worked examples, no technical background needed.";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  image: "/og/og-inside-the-machine.png",
});

const PDF_HREF = "/writing/Inside-the-Machine-Handbook.pdf";
const PDF_FILE = "Inside-the-Machine-Handbook.pdf";
const PDF_ASSET = "inside-the-machine-handbook";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    PERSON,
    {
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}/`,
      author: { "@id": `${SITE_URL}/#person` },
      about: [
        { "@type": "Thing", name: "Neural networks" },
        { "@type": "Thing", name: "Mechanistic interpretability" },
        { "@type": "Thing", name: "Explainable AI" },
      ],
      inLanguage: "en-GB",
    },
  ],
};

const BUTTON =
  "u-sans inline-flex items-center gap-2 rounded bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90 dark:bg-ink-dk dark:text-paper-dk";

const STRONG = "font-semibold text-ink dark:text-ink-dk";

function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <>
      <p className="u-eyebrow">§ {n}</p>
      <h2 className="mt-2 text-2xl font-semibold sm:text-[1.75rem]">{title}</h2>
    </>
  );
}

function Prose({ children, className = "mt-5" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`u-prose u-measure ${className} text-ink-body dark:text-ink-body-dk`}>
      {children}
    </div>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
      {children}
    </section>
  );
}

function HandbookDownload() {
  return (
    <DownloadLink
      href={PDF_HREF}
      fileName={PDF_FILE}
      asset={PDF_ASSET}
      surface="article-page"
      className={BUTTON}
    >
      Download the handbook (PDF)
      <span aria-hidden="true">&darr;</span>
    </DownloadLink>
  );
}

const READERS = [
  ["Leaders and boards", "who approve AI use and own the risk."],
  ["Risk, compliance and legal teams", "scoping “explainable AI” commitments."],
  ["Product and transformation teams", "deploying copilots and assistants."],
  ["Anyone talking to AI vendors", "who wants to ask sharper questions."],
];

const PARTS = [
  {
    title: "Part One: How a neural network works",
    items: [
      "From words to numbers",
      "Meaning as directions on a map",
      "Inside a single neuron",
      "Superposition: the overlap problem",
      "How networks learn",
      "Attention: query, key and value",
      "Heads, layers and the shared stream",
      "The complete journey, input to output",
      "Pretraining and fine-tuning",
    ],
  },
  {
    title: "Part Two: Mechanistic interpretability",
    items: [
      "What the field is trying to do",
      "The detective’s toolkit",
      "Case study: the “John and Mary” circuit",
      "Six hard problems",
      "Implications for trust, risk and opportunity",
      "Glossary and one-page recap",
    ],
  },
];

const IDEAS: [string, string][] = [
  [
    "Capability without an authored explanation.",
    "Ordinary software follows rules a programmer wrote. A neural network has no such rules: billions of numbers are tuned automatically until it performs well, and nobody decides what any one of them does.",
  ],
  [
    "Meaning lives in how a part is read, not in the part.",
    "Networks hold far more concepts than they have neurons, so each neuron carries several unrelated meanings at once. This is superposition, and it is why you cannot simply look inside and read the answer.",
  ],
  [
    "Fluency is built one word at a time.",
    "A model predicts one word, appends it, and runs the whole network again. Every sentence you read is thousands of narrow, separate predictions.",
  ],
  [
    "The assistant’s persona is a thin layer.",
    "Most knowledge comes from pretraining; the helpful, careful behaviour is shaped afterwards, and only partly controls what lies underneath.",
  ],
  [
    "Seeing every number is not understanding.",
    "We can record everything a model computes. Explaining why it produced an answer has so far been achieved only for narrow behaviours in small models, not for today’s frontier systems.",
  ],
];

const IMPLICATIONS = [
  <>
    Treat AI <strong className={STRONG}>capability</strong> and AI{" "}
    <strong className={STRONG}>explainability</strong> as two separate
    properties. Today they are not equal.
  </>,
  "Keep meaningful human review in high-stakes decisions, rather than assuming outputs can always be verified afterwards.",
  "Prefer vendors who are open about the limits of their interpretability and safety testing over those who claim full explainability.",
  "Monitor AI-driven decisions by testing outcomes across many cases, as well as with whatever mechanistic evidence is available.",
  "When regulation asks for “explainable AI”, know what the science can deliver today: validated explanations of narrow behaviours, not a full account of a large model’s reasoning.",
];

export default function InsideTheMachine() {
  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8">
      <JsonLd data={articleJsonLd} />

      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">Handbook · AI, explained for business</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Inside the Machine: How Neural Networks Think, and Why We Still
          Can&rsquo;t Fully Explain Them
        </h1>
        <p className="u-measure mt-5 text-lg italic text-ink-body dark:text-ink-body-dk">
          Every organisation using AI today relies on systems that even their
          creators cannot fully explain. This handbook shows, in plain language
          and with worked examples, how AI language models work under the hood,
          and what mechanistic interpretability, the field trying to
          reverse-engineer them, can and cannot yet tell us.
        </p>
        <p className="u-sans mt-6 text-sm text-ink-muted dark:text-ink-muted-dk">
          The full handbook is a free PDF,{" "}
          <a href="#download" className="u-link">
            at the end of this page &darr;
          </a>
        </p>
      </header>

      <Section>
        <SectionHeading n="1" title="Why I wrote it" />
        <Prose>
          <p>
            Most explanations of AI fall into two camps: hand-waving for
            executives, or mathematics for engineers. Leaders who approve AI
            investments, sign off on risk, or answer to a regulator need
            something in between: an accurate picture of the mechanism, without
            the equations.
          </p>
          <p>
            That picture matters because it changes decisions. If you know an AI
            system&rsquo;s outputs cannot be fully explained today, you design
            approval workflows, human oversight and vendor contracts
            differently.
          </p>
        </Prose>
        <div className="u-measure mt-8 border-l-2 border-ink pl-5 dark:border-ink-dk">
          <p className="u-eyebrow">The idea at the centre</p>
          <p className="mt-2 text-[1.05rem] text-ink dark:text-ink-dk">
            Every mechanism inside these systems is simple and fully known:
            multiply, add, and a small squashing rule, repeated at enormous
            scale. What is not yet known is what the trained numbers
            collectively add up to doing.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading n="2" title="Who it is for" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {READERS.map(([who, why]) => (
            <div key={who} className="border-t-2 border-ink pt-3 text-[0.95rem] dark:border-ink-dk">
              <strong className={`block ${STRONG}`}>{who}</strong>
              <span className="text-ink-body dark:text-ink-body-dk">{why}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading n="3" title="What’s inside" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {PARTS.map((p) => (
            <div key={p.title} className="rounded-lg border border-rule p-5 sm:p-6 dark:border-rule-dk">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <ol className="u-sans mt-3 list-decimal space-y-1 pl-5 text-[0.9rem] text-ink-body dark:text-ink-body-dk">
                {p.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <JourneyLoop />
      </Section>

      <Section>
        <SectionHeading n="4" title="Five ideas to take away" />
        <ol className="mt-6 divide-y divide-rule border-y border-rule dark:divide-rule-dk dark:border-rule-dk">
          {IDEAS.map(([lead, rest], i) => (
            <li key={lead} className="flex gap-5 py-5">
              <span
                aria-hidden="true"
                className="u-sans flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper dark:bg-ink-dk dark:text-paper-dk"
              >
                {i + 1}
              </span>
              <p className="text-[0.95rem] text-ink-body dark:text-ink-body-dk">
                <strong className={STRONG}>{lead}</strong> {rest}
              </p>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 text-lg font-semibold">A taste of the worked examples</h3>
        <Prose className="mt-3">
          <p>
            How can one neuron hold two unrelated ideas without confusing them?
            Store them with opposite signs, and let the reader cancel the one it
            does not want:
          </p>
        </Prose>
        <pre className="mt-5 overflow-x-auto rounded border border-rule bg-paper-raised px-5 py-4 font-mono text-[0.85rem] leading-relaxed text-ink-body dark:border-rule-dk dark:bg-paper-raised-dk dark:text-ink-body-dk">
{`"dog" stored as  A = +0.5,  B = +0.5
"red" stored as  A = +0.5,  B = −0.5

A reader looking for "dog" uses dials [+1, +1]
  dog present → 0.5 + 0.5 = 1.0  (strong signal)
  red present → 0.5 − 0.5 = 0    (cancelled out)`}
        </pre>
        <SuperpositionReaders />
        <Prose className="mt-8">
          <p>
            The same trick explains how a model tells a river bank from a money
            bank, and how it remembers word order. The handbook builds every
            concept this way, with small numbers you can check by hand.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="5" title="What it means for your organisation" />
        <ul className="mt-6 divide-y divide-rule border-y border-rule dark:divide-rule-dk dark:border-rule-dk">
          {IMPLICATIONS.map((t, i) => (
            <li key={i} className="flex gap-4 py-3">
              <span
                aria-hidden="true"
                className="u-sans pt-0.5 text-sm text-ink-faint dark:text-ink-muted-dk"
              >
                &rarr;
              </span>
              <span className="text-[0.95rem] text-ink-body dark:text-ink-body-dk">{t}</span>
            </li>
          ))}
        </ul>

        <div id="download" className="mt-12 scroll-mt-24 rounded-lg border border-rule p-6 sm:p-7 dark:border-rule-dk">
          <p className="u-eyebrow">Download the handbook</p>
          <p className="u-measure mt-3 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
            24 pages, written for business readers, with an analogy and a
            worked example in every section, a glossary of 19 terms, and a
            one-page recap you can hand to your team.
          </p>
          <div className="mt-6">
            <HandbookDownload />
          </div>
        </div>
      </Section>

      <footer className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
        <p className="u-eyebrow">Related</p>
        <ul className="mt-4 space-y-2 text-[0.95rem] text-ink-body dark:text-ink-body-dk">
          <li>
            <Link href="/governance" className="u-link">
              The Operational Authority Layer
            </Link>
            : governing what AI systems are allowed to do
          </li>
          <li>
            <Link href="/governance/autonomous-decision" className="u-link">
              The physics of an autonomous decision
            </Link>
          </li>
          <li>
            <Link href="/point-of-view" className="u-link">
              Four ideas, and the arguments against them
            </Link>
          </li>
        </ul>
      </footer>
    </div>
  );
}
