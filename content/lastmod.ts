import lastmod from "./.cms/lastmod.json";

/**
 * When each page last changed, from the admin panel's publishes (genetics_website.page_changes),
 * written by scripts/cms/sync.mjs at build time. Pages never changed through the panel have no date.
 */
const dates = lastmod as Record<string, string>;

export function lastModified(path: string): Date | undefined {
  const d = dates[path];
  return d ? new Date(d) : undefined;
}
