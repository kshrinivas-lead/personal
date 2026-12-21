/* The site's page title, as on the home page: a plain claim in large sans,
   then its answer in serif italic. Both halves are in one <h1>, so the page
   still has one title.

   The title is capped at the figure width (48rem, max-w-3xl), so it shares
   its right edge with the diagrams and section rules. Pages then have two
   widths only: that one and the narrower reading width of the text.
   Pages laid out on the wider 6xl grid (the factory reference) pass wide. */
export function PageTitle({
  title,
  accent,
  className = "mt-5",
  wide = false,
}: {
  title: React.ReactNode;
  accent?: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <h1
      className={`u-display text-[2.2rem] leading-[1.06] tracking-[-0.035em] sm:text-5xl ${wide ? "lg:w-[min(60rem,calc(100vw-4rem))]" : "max-w-3xl"} lg:text-[3.6rem] ${className}`}
    >
      {title}
      {accent && (
        <>
          {" "}
          <span className="font-serif font-normal italic tracking-[-0.01em] text-ink-muted dark:text-ink-muted-dk">
            {accent}
          </span>
        </>
      )}
    </h1>
  );
}
