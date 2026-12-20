import Link from "next/link";
import { CONTACT_EMAIL } from "@/config";
import { CONTACT_LINK, LINKEDIN, NAVIGATION, externalProps } from "./navigation";

/* Same menu as the header, in the same order, plus LinkedIn. */
const links = [...NAVIGATION, LINKEDIN, CONTACT_LINK];

export function Footer() {
  return (
    <footer className="mt-10 border-t border-rule dark:border-rule-dk">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-base font-semibold text-ink dark:text-ink-dk">
            Shrinivas Kulkarni
          </p>
          <p className="u-sans mt-1 text-xs text-ink-muted dark:text-ink-muted-dk">
            <a href={`mailto:${CONTACT_EMAIL}`} className="u-link">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              {...externalProps(link)}
              className="u-sans text-xs text-ink-muted transition-colors hover:text-ink dark:text-ink-muted-dk dark:hover:text-ink-dk"
            >
              {link.name}
              {link.external && <span aria-hidden="true"> &#8599;</span>}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-10 sm:px-8">
        <p className="u-sans text-xs text-ink-faint dark:text-ink-muted-dk">
          &copy; {new Date().getFullYear()} Shrinivas Kulkarni. British English
          throughout, deliberately.
        </p>
      </div>
    </footer>
  );
}
