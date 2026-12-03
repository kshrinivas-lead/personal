/* Diagrams for the Inside the Machine handbook page. Colours come from the .dg-* classes in globals.css. */

function Figure({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="mt-10">
      <div className="overflow-x-auto">{children}</div>
      <figcaption className="u-sans u-measure mt-3 text-sm text-ink-muted dark:text-ink-muted-dk">
        {caption}
      </figcaption>
    </figure>
  );
}

const STEPS = [
  ["Tokenise", "text into pieces"],
  ["Embed", "numbers + position"],
  ["Floors", "gather, then digest"],
  ["Score words", "~50,000 → %"],
  ["Pick a word", "e.g. Mary 85%"],
];

/* x of the i-th of five 116-wide boxes on a 680-wide canvas */
const sx = (i: number) => 16 + i * 133;

export function JourneyLoop() {
  return (
    <Figure caption="The complete journey, input to output. Every word an AI assistant writes is one full pass through the network; the word is appended to the input and the whole machine runs again.">
      <svg className="dg-svg" viewBox="0 0 680 214" role="img" aria-label="Five steps in sequence: tokenise the text into pieces; embed each piece as numbers with its position added; pass through dozens of floors where attention gathers context and neurons digest it; score all of roughly 50,000 vocabulary words as percentages; pick one word, for example Mary at 85 percent. A loop runs from the chosen word back to the start: append the word to the input and run the whole machine again.">
        <defs>
          <marker id="im1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon className="dg-ah" points="0,0 10,5 0,10" /></marker>
        </defs>
        <text className="dg-hd" x="16" y="22">One word per pass, then the whole machine runs again</text>
        {/* the floors box is drawn as a stack */}
        <rect className="dg-box" x={sx(2) + 8} y="36" width="116" height="62" rx="3" />
        <rect className="dg-box" x={sx(2) + 4} y="40" width="116" height="62" rx="3" />
        {STEPS.map(([t, s], i) => (
          <g key={t}>
            <rect className={i === 4 ? "dg-box ok" : "dg-box"} x={sx(i)} y="44" width="116" height="62" rx="3" />
            <text className="dg-tt" x={sx(i) + 58} y="70" textAnchor="middle">{t}</text>
            <text className="dg-sb" x={sx(i) + 58} y="91" textAnchor="middle">{s}</text>
            {i < 4 && (
              <line className="dg-ln" x1={sx(i) + 118 + (i === 2 ? 8 : 0)} y1="75" x2={sx(i) + 131} y2="75" markerEnd="url(#im1)" />
            )}
          </g>
        ))}
        <text className="dg-num" x={sx(2) + 62} y="124" textAnchor="middle">× dozens of floors</text>
        <path className="dg-ln" d={`M${sx(4) + 58} 106 V160 H${sx(0) + 58} V110`} markerEnd="url(#im1)" />
        <text className="dg-sb" x={(sx(0) + sx(4)) / 2 + 58} y="150" textAnchor="middle">
          append the word to the input, run every floor again
        </text>
        <text className="dg-sb" x="16" y="198">
          A long answer is thousands of these passes: separate, narrow, one-word predictions
        </text>
      </svg>
    </Figure>
  );
}

/* Superposition bars: zero line at y=170, 0.5 = 60px */
const Z = 170;
const BAR = 60;

function Bars({ x, name, b, cls }: { x: number; name: string; b: 1 | -1; cls: string }) {
  const bY = b > 0 ? Z - BAR : Z;
  return (
    <g>
      <text className="dg-tt" x={x + 52} y="82" textAnchor="middle">&ldquo;{name}&rdquo;</text>
      <line className="dg-ln" x1={x} y1={Z} x2={x + 104} y2={Z} />
      <rect className={`dg-box ${cls}`} x={x + 10} y={Z - BAR} width="34" height={BAR} />
      <text className="dg-sb" x={x + 27} y={Z - BAR - 6} textAnchor="middle">+0.5</text>
      <rect className={`dg-box ${cls}`} x={x + 60} y={bY} width="34" height={BAR} />
      <text className="dg-sb" x={x + 77} y={b > 0 ? Z - BAR - 6 : Z + BAR + 16} textAnchor="middle">
        {b > 0 ? "+0.5" : "−0.5"}
      </text>
      <text className="dg-num" x={x + 27} y="272" textAnchor="middle">A</text>
      <text className="dg-num" x={x + 77} y="272" textAnchor="middle">B</text>
    </g>
  );
}

export function SuperpositionReaders() {
  return (
    <Figure caption="Superposition in two neurons. “Dog” and “red” share neurons A and B, stored with opposite signs on B. Each reader’s dials add up the part it wants and cancel the other: same two muddy neurons, two different clean meanings.">
      <svg className="dg-svg" viewBox="0 0 680 304" role="img" aria-label="Left: two neurons, A and B, hold two concepts. Dog is stored as A plus 0.5 and B plus 0.5. Red is stored as A plus 0.5 and B minus 0.5. Right: a reader for dog uses dials plus 1, plus 1: dog gives 0.5 plus 0.5 equals 1.0, a strong signal, and red gives 0.5 minus 0.5 equals 0, cancelled. A reader for red uses dials plus 1, minus 1: dog gives 0, cancelled, and red gives 1.0, a strong signal.">
        <defs>
          <marker id="im2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon className="dg-ah" points="0,0 10,5 0,10" /></marker>
        </defs>
        <text className="dg-hd" x="16" y="22">Meaning lives in how the neurons are read</text>

        {/* Stored */}
        <rect className="dg-box" x="16" y="38" width="300" height="250" rx="3" />
        <text className="dg-sb" x="30" y="60" fontWeight="600">Stored across neurons A and B</text>
        <Bars x={40} name="dog" b={1} cls="ok" />
        <Bars x={186} name="red" b={-1} cls="warn" />

        <line className="dg-ln" x1="320" y1="163" x2="344" y2="163" markerEnd="url(#im2)" />

        {/* Read */}
        <rect className="dg-box" x="348" y="38" width="316" height="250" rx="3" />
        <text className="dg-sb" x="362" y="60" fontWeight="600">Read with different dials</text>

        <rect className="dg-box ok" x="364" y="76" width="284" height="96" rx="3" />
        <text className="dg-tt" x="378" y="100" fontSize="15">Reader for dog · dials [+1, +1]</text>
        <text className="dg-sb" x="378" y="128">dog: 0.5 + 0.5 = 1.0</text>
        <text className="dg-sb" x="634" y="128" textAnchor="end" fontWeight="600">strong</text>
        <text className="dg-sb" x="378" y="154">red: 0.5 − 0.5 = 0</text>
        <text className="dg-sb" x="634" y="154" textAnchor="end">cancelled</text>

        <rect className="dg-box warn" x="364" y="180" width="284" height="96" rx="3" />
        <text className="dg-tt" x="378" y="204" fontSize="15">Reader for red · dials [+1, −1]</text>
        <text className="dg-sb" x="378" y="232">dog: 0.5 − 0.5 = 0</text>
        <text className="dg-sb" x="634" y="232" textAnchor="end">cancelled</text>
        <text className="dg-sb" x="378" y="258">red: 0.5 + 0.5 = 1.0</text>
        <text className="dg-sb" x="634" y="258" textAnchor="end" fontWeight="600">strong</text>
      </svg>
    </Figure>
  );
}
