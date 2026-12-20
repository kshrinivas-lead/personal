/* The site menu. The header and the footer both read it, so they cannot
   drift apart. Point of View comes first because it is the clearest proof of
   how the work is done; then the four angles on the core question, each named
   by a short verb; then About. Contact is kept separate because the header
   draws it as a button; in the footer it is a plain link like the rest.
   LinkedIn sits in the footer only, to keep the header to one line at lg; it
   opens in a new tab and is marked with an arrow so it reads as leaving. */
import { ANGLES, anglePath } from "@/content/angles";

export type NavItem = { name: string; href: string; external?: boolean };

export const NAVIGATION: NavItem[] = [
  { name: "Point of View", href: "/point-of-view" },
  ...ANGLES.map((a) => ({ name: a.nav, href: anglePath(a.slug) })),
  { name: "About", href: "/about" },
];

export const LINKEDIN: NavItem = {
  name: "LinkedIn",
  href: "https://www.linkedin.com/in/kshrinivas2000/",
  external: true,
};

export const CONTACT_LINK: NavItem = { name: "Get in touch", href: "/contact" };

/* Extra props for a link that leaves the site. */
export const externalProps = (item: NavItem) =>
  item.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
