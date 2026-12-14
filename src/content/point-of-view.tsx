import Link from "next/link";

/*
 * The four ideas on /point-of-view. Each card leads with `summary` and
 * `objectionShort`, and keeps `body` and `objection` behind
 * "Read the full argument".
 */

export type Idea = {
  n: string;
  title: string;
  /** Two or three sentences for the card layout. */
  summary: string;
  /** One line for the card layout. */
  objectionShort: string;
  /** The full argument. */
  body: React.ReactNode[];
  /** The full objection. */
  objection: string;
};

/* The page opens like the home page: a plain claim, then its italic answer,
   then one quiet sentence on why. */
export const POV_HEADLINE = "These are views, not predictions.";
export const POV_ACCENT = "Each one comes with the strongest objection I know.";
export const POV_INTRO =
  "Seeing the other side is part of the point. I share them to help leaders, teams and organisations think more clearly about AI.";

export const IDEAS: Idea[] = [
  {
    n: "01",
    summary:
      "I look at a question from every side, separate what we know from what we assume, and build the smallest real version that can prove or break it. Then I share the reasoning, not just the answer, because a good idea gets adapted, not copied.",
    objectionShort:
      "It’s slow. The discipline is knowing when exploring has done its job, then shipping and learning from what you shipped.",
    title: "An idea isn’t finished until it’s practical",
    body: [
      <p key="a">
        I don’t trust an idea I’ve only looked at from one side. Most of my work follows the same path:
      </p>,
      <ul key="b" className="list-disc space-y-1.5 pl-5">
        <li>I start with a question, not a solution.</li>
        <li>I look at it from the side of the people who will have to live with it.</li>
        <li>I separate what we know from what we’re assuming.</li>
        <li>I build the smallest real version that can prove the idea or break it.</li>
      </ul>,
      <p key="c">
        Exploring the idea is where the learning happens. Analysing it keeps me honest. Making it practical is what
        makes it worth the effort. An idea a team can’t run with is just an opinion.
      </p>,
      <p key="d">
        I also share how I got there, not only the answer: the drafts, the dead ends, and where a conversation with an
        AI changed my thinking. How you reach an idea teaches more than the idea does, and that is how a growth mindset
        spreads through leaders, teams and organisations. It’s also why I distrust one-size-fits-all answers. A process
        reflects the culture of the company running it, so a good idea gets adapted, not copied.
      </p>,
    ],
    objection:
      "This is slow. Markets reward whoever commits first with confidence, and patient exploration can turn into an excuse never to commit. That’s fair. The real discipline is knowing when exploring has done its job. Then you ship, and treat what you shipped as the next round of learning.",
  },
  {
    n: "02",
    summary:
      "A rule that holds 98% of the time is a tendency, not a rule. Reliability comes from controls around the model, above all one that decides what an AI system may do before it acts. Controls are what make it safe to be bold.",
    objectionShort:
      "Gates slow things down, and nobody yet knows how far to open them. But it’s easier to open a gate you’ve built than to bolt one on later.",
    title: "Reliability, and the right to act, sit outside the model",
    body: [
      <p key="a">
        A prompt fix makes a model behave better most of the time. But a rule that holds 98% of the time isn’t a rule.
        It’s a tendency. Making the model “more careful” won’t make it reliable. Reliability comes from controls built
        around the model.
      </p>,
      <p key="b">
        The most important of those controls decides what a system is allowed to do before it acts. Companies already
        know how to do this for people: delegated authority, segregation of duties, approval limits. AI agents have
        nothing like that yet. Most of what gets called AI{" "}
        <Link
          href="/governance"
          className="underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-current dark:decoration-rule-dk"
        >
          governance
        </Link>{" "}
        today watches what has already happened. That has value, but it comes too late. The real question is what the
        system is structurally allowed to do before an action takes effect.
      </p>,
      <p key="c">
        None of this is a case for caution. I’m pro-AI, and I think most organisations are being too timid. Controls are
        what make it safe to be bold.
      </p>,
    ],
    objection:
      "Gates slow things down, and nobody yet knows how far to open them. I don’t fully know either. But it’s easier to open a gate you’ve built than to bolt one on after something has gone wrong.",
  },
  {
    n: "03",
    summary:
      "AI projects stall on data nobody profiled, rules nobody wrote down, incentives nobody checked and outcomes nobody owns. All of them can be found by asking the right questions before anyone writes code.",
    objectionShort:
      "Some problems only show up once something is running. So the questions shape the first build; they don’t replace it.",
    title: "The bottleneck is the organisation, not the technology",
    body: [
      <p key="a">
        When AI projects stall, the cause is rarely the model. It’s data nobody has profiled, rules nobody has written
        down, incentives nobody has checked, and outcomes nobody owns. You can find all of these by asking the right
        questions before anyone writes code. I’ve built a framework around asking them.
      </p>,
    ],
    objection:
      "Some problems only show up once something is running, and asking questions up front can become analysis that never ends. True. That’s why the questions are there to shape the first build, not replace it.",
  },
  {
    n: "04",
    summary:
      "If AI takes over routine work, people may stop building judgement. And when more of what we see arrives as AI-written summaries, we risk losing touch with what is really happening.",
    objectionShort:
      "I have no method for this, and it may not be solvable. It still deserves an open conversation.",
    title: "The second-order effects deserve an honest conversation",
    body: [
      <p key="a">
        If AI takes over routine work, people may stop building judgement, because judgement comes from handling
        ordinary cases again and again. And when more of what we see reaches us through AI-written summaries and
        stories, we risk losing direct contact with what is really happening.
      </p>,
    ],
    objection:
      "I don’t have a method for this, and I’m not sure it can be solved. But the people building these systems should be talking about it openly, not waiting for someone else to raise it.",
  },
];
