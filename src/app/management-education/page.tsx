import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, articleJsonLd } from "@/components/JsonLd";
import { TEACHING_ARTICLE } from "@/content/teaching";
import {
  ClassroomPhotos,
  CurriculumStages,
  DashboardFrame,
  DecisionPipeline,
} from "@/components/TeachingDiagrams";

/* The article text is the author's, word for word, from the draft
   "We train managers to operate systems AI will soon run.md". Do not edit
   it here without them. The stage line is left out at their request. */

const { path: PATH, title: TITLE, summary: SUMMARY, datePublished, ogImage } = TEACHING_ARTICLE;

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: `${TITLE} — Shrinivas Kulkarni`,
  description: SUMMARY,
  image: ogImage,
  imageAlt: `${TITLE}. An article by Shrinivas Kulkarni.`,
});

const jsonLd = articleJsonLd({
  path: PATH,
  headline: TITLE,
  description: SUMMARY,
  datePublished,
  keywords: [
    "Management education",
    "AI in management education",
    "Systems thinking",
    "Systems thinking curriculum",
    "MBA curriculum",
    "Business school",
    "Decision architecture",
    "AI and work",
    "Leadership education",
  ],
});

function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <>
      <p className="u-eyebrow">§ {n}</p>
      <h2 className="mt-2 text-2xl font-semibold sm:text-[1.75rem]">{title}</h2>
    </>
  );
}

const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">{children}</section>
);

const Prose = ({ children, className = "mt-5" }: { children: React.ReactNode; className?: string }) => (
  <div className={`u-prose u-measure text-ink-body dark:text-ink-body-dk ${className}`}>{children}</div>
);

type Stage = {
  n: string;
  name: string;
  body: string;
  levels: { name: string; body: string }[];
};

const STAGES: Stage[] = [
  {
    n: "1",
    name: "See.",
    body: "An organisation already runs on a hidden operating system. Students learn to see it before they try to manage inside it.",
    levels: [
      {
        name: "Level 1: The hidden operating system of organisations.",
        body: "Modern organisations are run by systems that coordinate people. Students learn to see the platforms, workflows and decision rules behind every department.",
      },
      {
        name: "Level 2: Systems thinking for business.",
        body: "Think in structures, feedback loops and delays, not events, and see why well-meant interventions often make things worse.",
      },
    ],
  },
  {
    n: "2",
    name: "Judge.",
    body: "Most decisions are no longer moments; they are pipelines of data, rules and thresholds. Students learn to judge where authority really sits, especially once AI joins the pipeline.",
    levels: [
      {
        name: "Level 3: Decision architecture.",
        body: "Break any decision into its parts, find where judgement is encoded, and ask who set the thresholds.",
      },
      {
        name: "Level 4: Digital systems literacy.",
        body: "Read software as organisational structure: what can change, what is fixed, and why technical debt is organisational debt.",
      },
      {
        name: "Level 5: Process design and automation.",
        body: "Design how work actually happens, exceptions first, and treat every automation as a transfer of authority, not just a gain in efficiency.",
      },
      {
        name: "Level 6: AI systems and governance.",
        body: "Govern systems that infer and predict rather than follow rules: model risk, drift, bias, and who answers when AI decides.",
      },
    ],
  },
  {
    n: "3",
    name: "Design.",
    body: "Finally, students design whole systems in which people and AI each do the work they should.",
    levels: [
      {
        name: "Level 7: Platform and product thinking.",
        body: "See the business itself as a system of platforms, interfaces, network effects and lock-in.",
      },
      {
        name: "Level 8: Organisational architecture and power.",
        body: "Map who really governs: those who own the systems, data and rules, not only those with titles.",
      },
      {
        name: "Level 9: Business system design studio.",
        body: "Bring it all together: design a real organisation, then defend it against failure, abuse and ethical stress.",
      },
    ],
  },
];

const LEARNED = [
  {
    lead: "The students were not the problem.",
    body: "Take the device away and give them a real case, and they think well. My own assumption was the weakest part of the experiment.",
  },
  {
    lead: "The format matters more than the content.",
    body: "Two hours of argument about one supply chain taught more systems thinking than a lecture on frameworks would.",
  },
  {
    lead: "Changing a curriculum is as hard as changing an organisation.",
    body: "Colleges, like companies, keep doing what their systems reward. That is the same lesson the curriculum teaches, and it is why I keep at it.",
  },
];

export default function ManagementEducation() {
  return (
    <div className="mx-auto max-w-5xl *:max-w-3xl px-5 sm:px-8">
      <JsonLd data={jsonLd} />
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <p className="u-eyebrow">
          Article · Preparing leaders · <time dateTime="2026-12-20">20 December 2026</time>
        </p>
        <PageTitle title="We train managers" accent="to operate systems AI will soon run" />


        <p className="u-lead mt-7">
          Most management education still trains people to operate the systems of a business: build the dashboard, run
          the model, apply the framework. AI now does much of that operating better, faster and almost for free.
        </p>

        <Prose className="mt-6">
          <p>
            Speaking at an IndiaAI Mission event at IIT Delhi on 18 December 2026, Vishal Sikka said this is what keeps
            him awake at night: universities in India still award degrees for skills such as administering routers and
            building Power BI dashboards (
            <a
              href="https://timesofindia.indiatimes.com/technology/tech-news/vishal-sikka-sees-enormous-opportunity-with-ai-and-that-there-is-enough-work-for-everybody-to-transform-the-world-as-we-know-it-but-says-what-keeps-him-awake-at-night-is-that-universities-in-india-are-/articleshow/136890367.cms"
              className="u-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Times of India
            </a>
            ). He was speaking mostly about engineering and IT. Business schools have the same problem, and we have had
            it for longer than we admit.
          </p>
        </Prose>
      </header>

      <Section>
        <SectionHeading n="1" title="The question" />
        <Prose>
          <p>If AI does the operating, what is left for a manager to learn?</p>
          <p>
            My answer: how to <strong>see</strong> the systems that run an organisation, how to <strong>judge</strong>{" "}
            where decisions and power actually sit inside them, and how to <strong>design</strong> better ones. None of
            that can be handed to a tool, because the tool is part of what is being judged.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="2" title="Where it started: a class without devices" />
        <Prose>
          <p>
            About two years ago I tested an assumption of my own. I believed today’s students lean so heavily on their
            devices that they struggle to reason without them.
          </p>
          <p>
            In a Digital Transformation class for MBA (IT) students at SICSR, Symbiosis International University, Pune,
            we discussed how digital transformation had changed McDonald’s supply chain. The condition was simple: every
            student handed in their phone and laptop at the door, so no one could look up an answer.
          </p>
          <p>
            The discussion ran for more than two hours. Students reasoned, explained and analysed better than I had
            expected. I was wrong, and I was glad to be.
          </p>
        </Prose>

        <ClassroomPhotos />

        <Prose className="mt-8">
          <p>
            A later session pushed further. We used critical analytical thinking to examine how strategies are formed,
            and how a decision can be made in a structured way, on facts and data rather than personal bias.
          </p>
          <p>
            Those sessions taught me that the capacity to think is there. What most programmes lack is the occasion to
            use it.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="3" title="What I built: see, judge, design" />
        <Prose>
          <p>
            From those experiments came a nine-level Systems Thinking curriculum for MBA students. It moves in three
            stages, each built on the one before.
          </p>
        </Prose>

        <CurriculumStages />

        {/* Same reading width and size as the paragraphs; only the
            pipeline figure is wider, like the other diagrams. */}
        <ol className="mt-10 space-y-10">
          {STAGES.map((s) => (
            <li key={s.n}>
              <p className="u-measure text-ink-body dark:text-ink-body-dk">
                <span className="u-sans mr-2 text-ink-faint dark:text-ink-muted-dk">{s.n}.</span>
                <strong className="font-semibold text-ink dark:text-ink-dk">{s.name}</strong> {s.body}
              </p>
              {s.n === "2" && <DecisionPipeline />}
              <ul className="u-measure mt-5 space-y-4 border-l-2 border-rule-strong pl-5 dark:border-rule-dk">
                {s.levels.map((l) => (
                  <li key={l.name} className="text-ink-body dark:text-ink-body-dk">
                    <strong className="font-semibold text-ink dark:text-ink-dk">{l.name}</strong> {l.body}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <Prose className="mt-8">
          <p>
            The aim is not a new set of tools. It is a different way of looking at every organisation they will join.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="4" title="One idea: managers don’t see the business" />
        <Prose>
          <p>Managers do not see the business. They see dashboards.</p>
          <p>
            A dashboard decides what exists, what matters and what stays invisible. Every KPI on it carries an
            assumption about what success looks like, and that assumption quietly shapes how people behave. A team
            measured on calls closed learns to close calls, not to solve problems.
          </p>
        </Prose>

        <DashboardFrame />

        <Prose className="mt-8">
          <p>
            This is why Sikka’s example matters. Building a Power BI dashboard is a skill AI can now do. Asking what
            the dashboard hides, and who chose what it shows, is a skill it cannot. The first is operating a system;
            the second is judging one.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="5" title="The question every student must answer" />
        <Prose>
          <p>The judging stage ends with a single question, and no student finishes without answering it:</p>
        </Prose>

        <blockquote className="u-measure mt-10 mb-10 border-l-[3px] border-ink pl-6 sm:pl-8 dark:border-ink-dk">
          <p className="font-serif text-[1.75rem] font-semibold italic leading-[1.25] tracking-[-0.01em] text-ink sm:text-[2.1rem] dark:text-ink-dk">
            Which decisions should never be delegated to machines, regardless of performance?
          </p>
        </blockquote>

        <Prose>
          <p>
            There is no correct answer to look up. A student has to weigh accountability, fairness and risk, and defend
            where they draw the line. That is the work managers will be paid for.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="6" title="What I learned" />
        <div className="u-measure mt-6 divide-y divide-rule border-t border-rule dark:divide-rule-dk dark:border-rule-dk">
          {LEARNED.map((b) => (
            <div key={b.lead} className="flex gap-4 py-5">
              <span aria-hidden="true" className="u-sans pt-0.5 text-sm text-ink-faint dark:text-ink-muted-dk">
                &rarr;
              </span>
              <p className="text-ink-body dark:text-ink-body-dk">
                <strong className="font-semibold text-ink dark:text-ink-dk">{b.lead}</strong> {b.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading n="7" title="The strongest objection" />
        <Prose>
          <p>
            <strong>“This is too abstract. MBA students need skills that get them hired.”</strong>
          </p>
          <p>
            It is a fair worry. Recruiters still ask for Excel, Power BI and named frameworks, and a student who cannot
            use them looks unready.
          </p>
          <p>
            But those are exactly the skills losing value fastest. A graduate who can only operate the tools competes
            with software that costs almost nothing. A graduate who can see what a system hides, find where its
            judgement is encoded and say which decisions must stay human is the one an organisation needs when AI
            arrives. The tools can be learnt in a week. The way of seeing takes a programme.
          </p>
        </Prose>
      </Section>

      <Section>
        <SectionHeading n="8" title="Teaching it with you" />
        <Prose>
          <p>
            I taught these ideas to MBA students at Symbiosis. They are now available as a workshop for leadership teams
            preparing their organisation for AI.
          </p>
          <p>
            If you lead a programme, a faculty or a team and want to try this way of thinking,{" "}
            <Link href="/contact#teaching" className="u-link font-semibold">
              invite me to teach or speak
            </Link>
            .
          </p>
          <p>
            <em>AI that should, not just AI that could.</em>
          </p>
        </Prose>
      </Section>

      <footer className="border-t border-rule py-12 sm:py-16 dark:border-rule-dk">
        <p className="u-measure text-[0.95rem] text-ink-muted dark:text-ink-muted-dk">
          Part of{" "}
          <Link href="/work/leaders" className="u-link">
            Preparing leaders
          </Link>
          . Related:{" "}
          <Link href="/decision-intelligence" className="u-link">
            Decision Intelligence
          </Link>{" "}
          &middot;{" "}
          <Link href="/governance/autonomous-decision" className="u-link">
            The physics of an autonomous decision
          </Link>{" "}
          &middot;{" "}
          <Link href="/cases" className="u-link">
            Teaching cases
          </Link>
        </p>
      </footer>
    </div>
  );
}
