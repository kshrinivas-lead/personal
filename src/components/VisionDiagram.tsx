/* The vision statement drawn from the ground up. Colours come from the .dg-* classes in globals.css. */

const LEVELS = [
  ["Purpose", 79],
  ["Outcome", 163],
  ["Method", 243],
  ["Foundation", 352],
] as const;

const FOUNDATION = [
  { title: "Strengths", x: 130, items: ["patience", "perseverance", "learning"] },
  { title: "Values", x: 407, items: ["empathy", "open-mindedness", "perspective taking"] },
];

/* Centre line of the content column (x 130 to 664). */
const CX = 397;

export function VisionDiagram() {
  return (
    <figure className="mt-10">
      <div className="overflow-x-auto">
        <svg
          className="dg-svg"
          viewBox="0 0 680 416"
          role="img"
          aria-label="The vision read from the bottom up. Foundation: strengths (patience, perseverance, learning) and values (empathy, open-mindedness, perspective taking). These feed the method, knowledge sharing, which creates the outcome, growth mindsets, which serves the purpose: better leaders, teams and organisations."
        >
          <defs>
            <marker id="vd1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <polygon className="dg-ah" points="0,0 10,5 0,10" />
            </marker>
          </defs>
          <text className="dg-hd" x="16" y="22">Read from the ground up</text>

          {LEVELS.map(([label, y]) => (
            <text key={label} className="dg-hd" x="16" y={y}>
              {label}
            </text>
          ))}

          {/* Purpose */}
          <rect className="dg-box ok" x={CX - 180} y="44" width="360" height="62" rx="3" />
          <text className="dg-tt" x={CX} y="72" textAnchor="middle">Better leaders, teams and organisations</text>
          <text className="dg-sb" x={CX} y="93" textAnchor="middle">what it is for</text>
          <line className="dg-ln" x1={CX} y1="132" x2={CX} y2="110" markerEnd="url(#vd1)" />

          {/* Outcome */}
          <rect className="dg-box" x={CX - 110} y="132" width="220" height="54" rx="3" />
          <text className="dg-tt" x={CX} y="157" textAnchor="middle">Growth mindsets</text>
          <text className="dg-sb" x={CX} y="176" textAnchor="middle">what it creates</text>
          <line className="dg-ln" x1={CX} y1="212" x2={CX} y2="190" markerEnd="url(#vd1)" />

          {/* Method */}
          <rect className="dg-box" x={CX - 110} y="212" width="220" height="54" rx="3" />
          <text className="dg-tt" x={CX} y="237" textAnchor="middle">Knowledge sharing</text>
          <text className="dg-sb" x={CX} y="256" textAnchor="middle">how I do it</text>

          {/* Foundation */}
          {FOUNDATION.map((f, i) => (
            <g key={f.title}>
              <rect className="dg-box" x={f.x} y="296" width="257" height="104" rx="3" />
              <text className="dg-tt" x={f.x + 128.5} y="322" textAnchor="middle">{f.title}</text>
              {f.items.map((item, j) => (
                <text key={item} className="dg-sb" x={f.x + 128.5} y={346 + j * 18} textAnchor="middle">
                  {item}
                </text>
              ))}
              <line
                className="dg-ln"
                x1={f.x + 128.5}
                y1="296"
                x2={i === 0 ? CX - 40 : CX + 40}
                y2="270"
                markerEnd="url(#vd1)"
              />
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="u-sans u-measure mt-3 text-sm text-ink-muted dark:text-ink-muted-dk">
        The vision, read from the ground up: strengths and values are what I bring, knowledge sharing
        is how I use them, growth mindsets are what that creates, and better leaders, teams and
        organisations are what it is for.
      </figcaption>
    </figure>
  );
}
