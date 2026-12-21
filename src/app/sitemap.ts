import type { MetadataRoute } from "next";
import { GROUNDED_PUBLISHED, SITE_URL } from "@/config";
import { CASES, casePath } from "@/content/cases";
import { ANGLES, anglePath } from "@/content/angles";
import {
  BASE_PATH as FACTORY_CHAINS,
  CHAPTERS as FACTORY_CHAPTERS,
  chapterPath,
} from "@/content/factory-chains/contents";

/* Required under `output: export` — see robots.ts. */
export const dynamic = "force-static";

/**
 * Emitted as a static /sitemap.xml at export time.
 *
 * Priorities are not a ranking lever — Google largely ignores them — but they
 * are an honest statement of what this site is for. Grounded is the reason the
 * site exists; the rest is context for it.
 *
 * lastModified is a build-time stamp. That is the correct semantic here: these
 * are static pages, so "when was this deployed" is the best available answer
 * to "when did this change".
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/point-of-view", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/writing/inside-the-machine",
      priority: 0.7,
      changeFrequency: "yearly" as const,
    },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    ...ANGLES.map((a) => ({
      path: anglePath(a.slug),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    {
      path: "/work/field-notes/factory-process-map",
      priority: 0.6,
      changeFrequency: "yearly" as const,
    },
    { path: FACTORY_CHAINS, priority: 0.7, changeFrequency: "monthly" as const },
    ...FACTORY_CHAPTERS.map((c) => ({
      path: chapterPath(c.slug),
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
    { path: `${FACTORY_CHAINS}/about`, priority: 0.4, changeFrequency: "yearly" as const },
    { path: `${FACTORY_CHAINS}/changes`, priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/governance", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/governance/autonomous-decision",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/decision-intelligence",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    { path: "/org-design", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/management-education", priority: 0.7, changeFrequency: "monthly" as const },
    {
      path: "/structural-tension",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    { path: "/cases", priority: 0.7, changeFrequency: "weekly" as const },
    ...CASES.map((c) => ({
      path: casePath(c.slug),
      priority: 0.7,
      changeFrequency:
        c.status === "developing" ? ("weekly" as const) : ("yearly" as const),
    })),
    { path: "/about", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.4, changeFrequency: "yearly" as const },
    ...(GROUNDED_PUBLISHED
      ? [
          { path: "/grounded", priority: 0.9, changeFrequency: "monthly" as const },
          {
            path: "/grounded/toolkit",
            priority: 0.9,
            changeFrequency: "monthly" as const,
          },
        ]
      : []),
  ];

  return routes.map((route) => ({
    /* trailingSlash: true in next.config — every canonical Next emits ends in
       a slash, so the sitemap must agree or Search Console sees two URLs. */
    url: `${SITE_URL}${route.path}/`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
