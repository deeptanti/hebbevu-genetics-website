import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { breeds } from "@/content/breeds";
import { conventional, sexSorted } from "@/content/services";
import { footerNav, primaryNav, site } from "@/content/site";
import { lastModified } from "@/content/lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/", "/book", "/contact", "/breeds/compare", conventional.href, sexSorted.href]);
  for (const n of primaryNav) {
    paths.add(n.href);
    n.children?.forEach((c) => paths.add(c.href));
  }
  footerNav.flatMap((c) => c.items).forEach((i) => !["/careers"].includes(i.href) && paths.add(i.href));
  breeds.forEach((b) => paths.add(`/breeds/${b.slug}`));
  articles.forEach((a) => paths.add(`/knowledge/${a.slug}`));
  // lastModified: only real changes made through the admin panel, so search engines can trust it.
  return [...paths].map((p) => {
    const changed = lastModified(p);
    return { url: `${site.url}${p === "/" ? "" : p}`, ...(changed ? { lastModified: changed } : {}) };
  });
}
