/* Diagrams for "We train managers to operate systems AI will soon run".
   Colours come from the .dg-* classes in globals.css, so they follow the
   light/dark toggle. Each figure draws twice: a wide layout from sm up, and a
   stacked one for phones, so nothing has to scroll sideways or shrink to an
   unreadable size. Only one is displayed at a time, and display:none takes
   the other out of the accessibility tree, so the alt text is read once. */

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="mt-10 mb-2">
      {children}
      <figcaption className="u-sans u-measure mt-3 text-sm text-ink-muted dark:text-ink-muted-dk">
        {caption}
      </figcaption>
    </figure>
  );
}

const WIDE = "dg-svg hidden sm:block";
const NARROW = "dg-svg dg-narrow mx-auto sm:hidden";

function Arrowheads({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <polygon className="dg-ah" points="0,0 10,5 0,10" />
      </marker>
      <marker id={`${id}w`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <polygon className="dg-ah warn" points="0,0 10,5 0,10" />
      </marker>
    </defs>
  );
}

/* ---- 1. See → Judge → Design, with the nine levels -------------------- */

const STAGES = [
  {
    n: "1",
    name: "See",
    sub: "the hidden system",
    levels: [
      ["The hidden operating", "system of organisations"],
      ["Systems thinking", "for business"],
    ],
  },
  {
    n: "2",
    name: "Judge",
    sub: "where authority sits",
    levels: [
      ["Decision", "architecture"],
      ["Digital systems", "literacy"],
      ["Process design", "and automation"],
      ["AI systems", "and governance"],
    ],
  },
  {
    n: "3",
    name: "Design",
    sub: "people and AI together",
    levels: [
      ["Platform and", "product thinking"],
      ["Organisational", "architecture and power"],
      ["Business system", "design studio"],
    ],
  },
];

const CURRICULUM_ALT =
  "The curriculum in three stages, left to right, each built on the one before. " +
  "Stage 1, See, holds level 1, the hidden operating system of organisations, and level 2, systems thinking for business. " +
  "Stage 2, Judge, holds level 3, decision architecture; level 4, digital systems literacy; level 5, process design and automation; and level 6, AI systems and governance. " +
  "Stage 3, Design, holds level 7, platform and product thinking; level 8, organisational architecture and power; and level 9, the business system design studio.";

export function CurriculumStages() {
  let level = 0;
  let levelN = 0;
  return (
    <Figure caption="Nine levels in three stages. Each stage is built on the one before.">
      {/* Wide: three columns, left to right */}
      <svg className={WIDE} viewBox="0 0 680 352" role="img" aria-label={CURRICULUM_ALT}>
        <Arrowheads id="cs" />
        {STAGES.map((s, i) => {
          const x = 4 + i * 228;
          return (
            <g key={s.name}>
              <rect className="dg-box" x={x} y="12" width="208" height="84" rx="3" style={{ strokeWidth: 1.6 }} />
              <text className="dg-num" x={x + 14} y="34">STAGE {s.n}</text>
              <text className="dg-tt" x={x + 14} y="58" style={{ fontSize: 19 }}>{s.name}</text>
              <text className="dg-sb" x={x + 14} y="80">{s.sub}</text>
              {i < 2 && (
                <line className="dg-ln" x1={x + 210} y1="54" x2={x + 224} y2="54" markerEnd="url(#cs)" />
              )}
              <line className="dg-ln dash" x1={x + 12} y1="96" x2={x + 12} y2={112 + (s.levels.length - 1) * 60 + 26} />
              {s.levels.map(([a, b], j) => {
                level += 1;
                const y = 112 + j * 60;
                return (
                  <g key={a}>
                    <rect className="dg-box" x={x + 24} y={y} width="184" height="50" rx="3" />
                    <text className="dg-num" x={x + 34} y={y + 21}>{level}</text>
                    <text className="dg-sb" x={x + 50} y={y + 21}>{a}</text>
                    <text className="dg-sb" x={x + 50} y={y + 37}>{b}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {/* Phone: the same stages stacked, top to bottom */}
      <svg className={NARROW} viewBox="0 0 340 652" role="img" aria-label={CURRICULUM_ALT}>
        <Arrowheads id="csn" />
        {(() => {
          let y = 4;
          return STAGES.map((s, i) => {
            const top = y;
            const levelsTop = top + 72;
            y = levelsTop + s.levels.length * 40 + (i < 2 ? 34 : 0);
            return (
              <g key={s.name}>
                <rect className="dg-box" x="2" y={top} width="336" height="60" rx="3" style={{ strokeWidth: 1.6 }} />
                <text className="dg-num" x="16" y={top + 24}>STAGE {s.n}</text>
                <text className="dg-tt" x="16" y={top + 46} style={{ fontSize: 18 }}>{s.name}</text>
                <text className="dg-sb" x="324" y={top + 46} textAnchor="end">{s.sub}</text>
                <line className="dg-ln dash" x1="18" y1={top + 60} x2="18" y2={levelsTop + (s.levels.length - 1) * 40 + 16} />
                {s.levels.map(([a, b], j) => {
                  levelN += 1;
                  const ly = levelsTop + j * 40;
                  return (
                    <g key={a}>
                      <rect className="dg-box" x="32" y={ly} width="306" height="32" rx="3" />
                      <text className="dg-num" x="44" y={ly + 21}>{levelN}</text>
                      <text className="dg-sb" x="62" y={ly + 21}>{a} {b}</text>
                    </g>
                  );
                })}
                {i < 2 && (
                  <line className="dg-ln" x1="170" y1={y - 30} x2="170" y2={y - 6} markerEnd="url(#csn)" />
                )}
              </g>
            );
          });
        })()}
      </svg>
    </Figure>
  );
}

/* ---- 2. The dashboard decides what exists ----------------------------- */

const KPIS = [
  ["Calls closed", "1,240"],
  ["Average handle time", "4m 12s"],
  ["Target met", "96%"],
  ["Queue", "38"],
];

const LEFT_OUT = [
  ["Problems", "actually solved"],
  ["Customers who", "called back"],
  ["Customers who", "gave up"],
  ["Workarounds", "staff invent"],
];

const DASHBOARD_ALT =
  "A dashboard drawn as a frame holding four numbers: calls closed, average handle time, target met and queue length. " +
  "Outside the frame, faded and dashed, are parts of the business it leaves out: problems actually solved, customers who called back, customers who gave up, and the workarounds staff invent. " +
  "A note asks who chose what the dashboard shows.";

export function DashboardFrame() {
  return (
    <Figure caption="What is inside the frame is what the team is measured on. What is outside it does not exist, as far as the dashboard is concerned.">
      {/* Wide */}
      <svg className={WIDE} viewBox="0 0 680 318" role="img" aria-label={DASHBOARD_ALT}>
        <Arrowheads id="df" />
        <rect className="dg-frame" x="170" y="34" width="340" height="228" rx="4" />
        <text className="dg-hd" x="186" y="58">Dashboard · Service team</text>
        {KPIS.map(([label, value], i) => {
          const x = 186 + (i % 2) * 158;
          const y = 72 + Math.floor(i / 2) * 92;
          return (
            <g key={label}>
              <rect className="dg-box" x={x} y={y} width="150" height="80" rx="3" />
              <text className="dg-sb" x={x + 12} y={y + 24}>{label}</text>
              <text className="dg-big" x={x + 12} y={y + 58}>{value}</text>
            </g>
          );
        })}

        {LEFT_OUT.map(([a, b], i) => {
          const x = i < 2 ? 8 : 534;
          const y = 52 + (i % 2) * 108;
          return (
            <g key={a + b} className="dg-fade">
              <rect className="dg-box ghost" x={x} y={y} width="138" height="68" rx="3" />
              <text className="dg-sb" x={x + 12} y={y + 30}>{a}</text>
              <text className="dg-sb" x={x + 12} y={y + 47}>{b}</text>
            </g>
          );
        })}
        <text className="dg-hd dg-fade" x="77" y="256" textAnchor="middle">Not shown</text>
        <text className="dg-hd dg-fade" x="603" y="256" textAnchor="middle">Not shown</text>

        <text className="dg-nt warn" x="340" y="296" textAnchor="middle">Who chose what it shows?</text>
        <line className="dg-ln warn" x1="340" y1="282" x2="340" y2="266" markerEnd="url(#dfw)" />
      </svg>

      {/* Phone */}
      <svg className={NARROW} viewBox="0 0 340 512" role="img" aria-label={DASHBOARD_ALT}>
        <Arrowheads id="dfn" />
        {LEFT_OUT.slice(0, 2).map(([a, b], i) => (
          <g key={a + b} className="dg-fade">
            <rect className="dg-box ghost" x={4 + i * 170} y="20" width="162" height="56" rx="3" />
            <text className="dg-sb" x={16 + i * 170} y="44">{a}</text>
            <text className="dg-sb" x={16 + i * 170} y="61">{b}</text>
          </g>
        ))}
        <text className="dg-hd dg-fade" x="170" y="12" textAnchor="middle">Not shown</text>

        <rect className="dg-frame" x="4" y="96" width="332" height="250" rx="4" />
        <text className="dg-hd" x="18" y="120">Dashboard · Service team</text>
        {KPIS.map(([label, value], i) => {
          const x = 18 + (i % 2) * 156;
          const y = 134 + Math.floor(i / 2) * 102;
          return (
            <g key={label}>
              <rect className="dg-box" x={x} y={y} width="148" height="92" rx="3" />
              <text className="dg-sb" x={x + 12} y={y + 26}>{label === "Average handle time" ? "Avg handle time" : label}</text>
              <text className="dg-big" x={x + 12} y={y + 64}>{value}</text>
            </g>
          );
        })}

        {LEFT_OUT.slice(2).map(([a, b], i) => (
          <g key={a + b} className="dg-fade">
            <rect className="dg-box ghost" x={4 + i * 170} y="366" width="162" height="56" rx="3" />
            <text className="dg-sb" x={16 + i * 170} y="390">{a}</text>
            <text className="dg-sb" x={16 + i * 170} y="407">{b}</text>
          </g>
        ))}
        <text className="dg-hd dg-fade" x="170" y="442" textAnchor="middle">Not shown</text>

        <rect className="dg-box warn" x="70" y="462" width="200" height="34" rx="3" />
        <text className="dg-nt warn" x="170" y="484" textAnchor="middle">Who chose what it shows?</text>
      </svg>
    </Figure>
  );
}

/* ---- 3. A decision as a pipeline -------------------------------------- */

const STEPS = [
  ["Data", "what is", "collected"],
  ["Filters", "what is", "left out"],
  ["Rules", "if this,", "then that"],
  ["Threshold", "the line", "someone set"],
  ["Action", "what", "happens"],
];

const PIPELINE_ALT =
  "A decision drawn as a pipeline of five steps: data, filters, rules, threshold, action. " +
  "A bracket over filters, rules and threshold asks: where is judgement encoded? " +
  "Between the threshold and the action, a dashed branch leads to a person who may step in to review, or may not. " +
  "If no one steps in, the threshold decides on its own.";

export function DecisionPipeline() {
  const bx = (i: number) => 8 + i * 139;
  return (
    <Figure caption="Most decisions are no longer moments. The judgement sits in the filters, rules and thresholds, set long before the action runs.">
      {/* Wide */}
      <svg className={WIDE} viewBox="0 0 680 280" role="img" aria-label={PIPELINE_ALT}>
        <Arrowheads id="dp" />
        <text className="dg-nt warn" x={bx(2) + 54} y="22" textAnchor="middle" fontWeight="600">Where is judgement encoded?</text>
        <path className="dg-ln warn" d={`M${bx(1) + 4} 46 V36 H${bx(3) + 104} V46`} />
        <line className="dg-ln warn" x1={bx(2) + 54} y1="28" x2={bx(2) + 54} y2="36" />

        {STEPS.map(([name, a, b], i) => (
          <g key={name}>
            <rect
              className={i >= 1 && i <= 3 ? "dg-box warn" : "dg-box"}
              x={bx(i)}
              y="56"
              width="108"
              height="80"
              rx="3"
            />
            <text className="dg-tt" x={bx(i) + 12} y="86">{name}</text>
            <text className="dg-sb" x={bx(i) + 12} y="108">{a}</text>
            <text className="dg-sb" x={bx(i) + 12} y="124">{b}</text>
            {i < 4 && (
              <line className="dg-ln" x1={bx(i) + 110} y1="96" x2={bx(i + 1) - 4} y2="96" markerEnd="url(#dp)" />
            )}
          </g>
        ))}

        {/* The optional human step */}
        <path className="dg-ln dash" d={`M${bx(3) + 54} 138 V214 H${bx(3) + 78}`} markerEnd="url(#dp)" />
        <rect className="dg-box ghost" x={bx(3) + 82} y="188" width="124" height="52" rx="3" />
        <text className="dg-tt" x={bx(3) + 94} y="210" style={{ fontSize: 14 }}>A person?</text>
        <text className="dg-sb" x={bx(3) + 94} y="228">may step in</text>
        <path className="dg-ln dash" d={`M${bx(3) + 208} 214 H${bx(4) + 92} V140`} markerEnd="url(#dp)" />
        <text className="dg-sb" x="672" y="266" textAnchor="end">If no one steps in, the threshold decides.</text>
      </svg>

      {/* Phone */}
      <svg className={NARROW} viewBox="0 0 340 496" role="img" aria-label={PIPELINE_ALT}>
        <Arrowheads id="dpn" />
        {(() => {
          const ys = [4, 80, 156, 232, 384];
          return (
            <>
              {STEPS.map(([name, a, b], i) => (
                <g key={name}>
                  <rect
                    className={i >= 1 && i <= 3 ? "dg-box warn" : "dg-box"}
                    x="4"
                    y={ys[i]}
                    width="200"
                    height="52"
                    rx="3"
                  />
                  <text className="dg-tt" x="16" y={ys[i] + 22}>{name}</text>
                  <text className="dg-sb" x="16" y={ys[i] + 41}>{a} {b}</text>
                  {i < 3 && (
                    <line className="dg-ln" x1="104" y1={ys[i] + 54} x2="104" y2={ys[i + 1] - 4} markerEnd="url(#dpn)" />
                  )}
                </g>
              ))}
              <line className="dg-ln" x1="60" y1={ys[3] + 54} x2="60" y2={ys[4] - 4} markerEnd="url(#dpn)" />

              {/* Bracket over filters, rules and threshold */}
              <path className="dg-ln warn" d={`M210 ${ys[1]} H220 V${ys[3] + 52} H210`} />
              <line className="dg-ln warn" x1="220" y1="182" x2="230" y2="182" />
              <text className="dg-nt warn" x="236" y="168" fontWeight="600">Where is</text>
              <text className="dg-nt warn" x="236" y="186" fontWeight="600">judgement</text>
              <text className="dg-nt warn" x="236" y="204" fontWeight="600">encoded?</text>

              {/* The optional human step */}
              <path className="dg-ln dash" d={`M150 ${ys[3] + 54} V330 H186`} markerEnd="url(#dpn)" />
              <rect className="dg-box ghost" x="190" y="304" width="146" height="52" rx="3" />
              <text className="dg-tt" x="202" y="326" style={{ fontSize: 14 }}>A person?</text>
              <text className="dg-sb" x="202" y="344">may step in</text>
              <path className="dg-ln dash" d={`M263 358 V410 H208`} markerEnd="url(#dpn)" />

              <text className="dg-sb" x="4" y="470">If no one steps in,</text>
              <text className="dg-sb" x="4" y="488">the threshold decides.</text>
            </>
          );
        })()}
      </svg>
    </Figure>
  );
}

/* ---- 5. Classroom photos ----------------------------------------------
   Real photographs from the LinkedIn post, to be added by Shrinivas. Put
   the files in public/teaching/ and list them here; until then a clearly
   marked placeholder shows where they go. Never a generated picture. */

export type Photo = { src: string; alt: string; width: number; height: number };

export const CLASSROOM_PHOTOS: Photo[] = [
  {
    src: "/teaching/sicsr-class-whiteboard.jpg",
    alt: "A student stands at a whiteboard, pointing to a hand-drawn flow diagram of boxes and arrows, while four classmates stand beside him smiling.",
    width: 480,
    height: 360,
  },
  {
    src: "/teaching/sicsr-class-group.jpg",
    alt: "A group photo of the class, about twenty MBA students standing between the desks of a classroom, with Shrinivas Kulkarni in the foreground.",
    width: 480,
    height: 360,
  },
];

export function ClassroomPhotos({ caption }: { caption?: string }) {
  if (CLASSROOM_PHOTOS.length === 0) {
    return (
      <div
        role="note"
        className="u-sans mt-10 mb-2 rounded-lg border-2 border-dashed border-partial bg-partial-bg px-6 py-10 text-center dark:border-[#d4b25a] dark:bg-partial-bg-dk"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-partial dark:text-[#d4b25a]">
          Photo placeholder
        </p>
        <p className="mt-2 text-sm text-ink-body dark:text-ink-body-dk">
          1–2 real classroom photos from the LinkedIn post go here.
          <br />
          Add files to <code>public/teaching/</code> and list them in <code>CLASSROOM_PHOTOS</code>.
        </p>
      </div>
    );
  }
  return (
    <figure className="u-measure mt-10 mb-2">
      <div className={`grid gap-3 ${CLASSROOM_PHOTOS.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {CLASSROOM_PHOTOS.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimised
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            loading="lazy"
            className="h-auto w-full rounded-lg ring-1 ring-rule dark:ring-rule-dk"
          />
        ))}
      </div>
      {caption && (
        <figcaption className="u-sans u-measure mt-3 text-sm text-ink-muted dark:text-ink-muted-dk">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
