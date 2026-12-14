/* The site's page title, as on the home page: a plain claim in large sans,
   then its answer in serif italic. Both halves are in one <h1>, so the page
   still has one title.

   From lg up the title reaches past the 3xl reading column to the full 5xl
   width that the nav uses. It is not a direct child of the page wrapper, so
   the wrapper's *:max-w-3xl does not cap it. */
export function PageTitle({
  title,
  accent,
  className = "mt-5",
}: {
  title: React.ReactNode;
  accent?: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={`u-display text-[2.2rem] leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:w-[min(60rem,calc(100vw-4rem))] lg:text-[3.6rem] ${className}`}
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
