/**
 * A plain-language definition near the top of a page: the one passage a
 * reader, a search engine or an AI assistant can quote on its own without
 * the rest of the argument. Keep it to two or three sentences that name the
 * thing and say what it is.
 */
export function InBrief({ children }: { children: React.ReactNode }) {
  return (
    <aside
      aria-label="In brief"
      className="u-measure mt-8 border-l-2 border-ink pl-5 dark:border-ink-dk"
    >
      <p className="u-sans text-xs font-semibold uppercase tracking-widest text-ink-muted dark:text-ink-muted-dk">
        In brief
      </p>
      <p className="mt-2 text-ink-body dark:text-ink-body-dk">{children}</p>
    </aside>
  );
}
