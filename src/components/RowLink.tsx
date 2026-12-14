import Link from "next/link";

/* One piece of work in a list: a small type label, the title, an arrow.
   The whole row is the link. Used wherever the site lists its work, in
   place of buttons. Wrap rows in <RowList>, which draws the closing rule. */
export function RowLink({
  href,
  kind,
  title,
  note,
}: {
  href: string;
  kind?: string;
  title: string;
  note?: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-baseline justify-between gap-4 border-t border-rule py-3.5 dark:border-rule-dk"
      >
        <span>
          {kind && (
            <span className="u-sans block text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint dark:text-ink-muted-dk">
              {kind}
            </span>
          )}
          <span className="text-[1.02rem] leading-snug text-ink group-hover:underline group-hover:decoration-rule-strong group-hover:underline-offset-4 dark:text-ink-dk">
            {title}
          </span>
          {note && (
            <span className="u-sans mt-0.5 block text-xs text-ink-muted dark:text-ink-muted-dk">
              {note}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="u-sans text-ink-muted transition-transform group-hover:translate-x-1 dark:text-ink-muted-dk"
        >
          &rarr;
        </span>
      </Link>
    </li>
  );
}

export function RowList({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <ul className={`border-b border-rule dark:border-rule-dk ${className}`}>{children}</ul>;
}
