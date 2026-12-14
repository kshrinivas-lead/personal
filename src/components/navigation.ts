/* The site menu. The header and the footer both read it, so they cannot
   drift apart. Contact is kept separate because the header draws it as a
   button; in the footer it is a plain link like the rest. LinkedIn opens in
   a new tab and is marked with an arrow so it reads as leaving the site. */
export type NavItem = { name: string; href: string; external?: boolean };

export const NAVIGATION: NavItem[] = [
  { name: "Point of View", href: "/point-of-view" },
  { name: "Writing", href: "/writing" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/kshrinivas2000/", external: true },
];

export const CONTACT_LINK: NavItem = { name: "Contact", href: "/contact" };

/* Extra props for a link that leaves the site. */
export const externalProps = (item: NavItem) =>
  item.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
