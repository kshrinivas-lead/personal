import { GROUNDED_PUBLISHED } from "@/config";
import { CASES, casePath } from "@/content/cases";
import { TEACHING_ARTICLE } from "@/content/teaching";

/*
 * The four angles on one question: what must an organisation become when AI
 * can do the work? The site groups its work by these, not by type. The home
 * page, /work and the four angle pages all read from this list, so a piece
 * filed here appears everywhere it should and nowhere else.
 *
 * `idea` names the Point of View essay that argues the angle (its `n` in
 * content/point-of-view.tsx). The essay itself is not copied here.
 */

export const CORE_QUESTION = "What must an organisation become when AI can do the work?";

export type AnglePiece = { kind: string; title: string; href: string; note?: string };

export type Angle = {
  slug: string;
  /** Short label for the menu. */
  nav: string;
  /** Section name. */
  name: string;
  question: string;
  /** The question split for PageTitle: plain claim, then italic answer. */
  titleLead: string;
  titleAccent: string;
  /** One sentence for cards. */
  blurb: string;
  /** Short intro for the angle page. */
  intro: string;
  idea: string;
  pieces: AnglePiece[];
  /** Set while an angle is a placeholder awaiting its own content. */
  placeholder?: string;
};

export const ANGLES: Angle[] = [
  {
    slug: "getting-ready",
    nav: "Ready",
    name: "Getting ready",
    question: "Is the organisation ready to start?",
    titleLead: "Is the organisation",
    titleAccent: "ready to start?",
    blurb:
      "Most AI investments fail on foundations nobody checked. These are the tests to run before the money is committed.",
    intro:
      "The model is rarely what decides whether an AI investment pays off. The organisation underneath it is: its data, its rules, its incentives and who owns the outcome. All of that can be tested before anyone writes code, and it should be.",
    idea: "01",
    pieces: GROUNDED_PUBLISHED
      ? [
          {
            kind: "Open framework · Concept note",
            title: "Grounded: is the organisation ready for this AI investment?",
            href: "/grounded",
          },
          {
            kind: "Practice toolkit · 8 free artifacts",
            title: "The Grounded Practice Toolkit",
            href: "/grounded/toolkit",
          },
        ]
      : [],
  },
  {
    slug: "governing",
    nav: "Govern",
    name: "Governing",
    question: "Who decides once AI acts?",
    titleLead: "Who decides",
    titleAccent: "once AI acts?",
    blurb:
      "Where the right to act sits, and what a decision worth trusting is made of.",
    intro:
      "Governing what an AI system says is not the same as governing what it does. Once a system can take a real action inside a business, someone has to have decided, in advance, what it may do and within what limits. Most organisations have not.",
    idea: "02",
    pieces: [
      { kind: "Public brief", title: "The Operational Authority Layer", href: "/governance" },
      { kind: "Article", title: "The physics of an autonomous decision", href: "/governance/autonomous-decision" },
      {
        kind: "Article",
        title: "Decision Intelligence: why most organisations have data, not decisions",
        href: "/decision-intelligence",
      },
    ],
  },
  {
    slug: "reorganising",
    nav: "Reorganise",
    name: "Reorganising",
    question: "How should work be organised?",
    titleLead: "How should work",
    titleAccent: "be organised?",
    blurb:
      "Structures built for one way of working, questioned for the next. And how the work actually runs today.",
    intro:
      "An org chart records the reasons work was arranged the way it was. When AI can take on part of that work, some of those reasons stop holding. Changing the structure starts with knowing, honestly, how the work runs now.",
    idea: "03",
    pieces: [
      { kind: "Article", title: "Your org chart is a record of old reasons", href: "/org-design" },
      {
        kind: "Framework + workbook",
        title: "Structural Tension Framework for Today’s Organizations",
        href: "/structural-tension",
      },
      {
        kind: "Field notes · Working reference",
        title: "The Factory as a System of Chains",
        href: "/work/field-notes/factory-chains",
        note: "Fifteen chapters and a PDF, with a companion map: how a factory runs, on one page.",
      },
    ],
  },
  {
    slug: "leaders",
    nav: "Lead",
    name: "Preparing leaders",
    question: "Who will lead it?",
    titleLead: "Who will",
    titleAccent: "lead it?",
    blurb:
      "Teaching, cases and plain-language explanations for the people who will have to lead the change.",
    intro:
      "An organisation that changes how it works needs leaders who can judge what AI can and cannot do, and who will own the result. I teach as visiting faculty at Symbiosis, and most of what I think is tested first in a classroom, by people with no reason to be polite about it.",
    idea: "04",
    pieces: [
      {
        kind: "Article · Teaching and curriculum",
        title: TEACHING_ARTICLE.title,
        href: TEACHING_ARTICLE.path,
        note: TEACHING_ARTICLE.summary,
      },
      {
        kind: "Handbook · AI, explained for business",
        title: "Inside the Machine: how neural networks think",
        href: "/writing/inside-the-machine",
      },
      ...CASES.map((c) => ({
        kind: "Teaching case · Leadership, boards and accountability",
        title: c.title,
        href: casePath(c.slug),
      })),
    ],
  },
];

export const anglePath = (slug: string) => `/work/${slug}`;

export function getAngle(slug: string): Angle {
  const a = ANGLES.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown angle: ${slug}`);
  return a;
}
