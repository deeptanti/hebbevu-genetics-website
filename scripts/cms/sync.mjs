/**
 * Writes the admin panel's published content to content/.cms/<module>.json before a build.
 *
 * - With WEBSITE_DATABASE_URL: reads schema genetics_website (read-only role) and writes every
 *   module listed in scripts/cms/modules.json. Any failure stops the build, so a broken database
 *   never replaces the live site: Vercel keeps serving the last good deployment.
 * - Without it, outside Vercel: writes empty files, and the site builds from the content/ literals.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { reconstruct } from "./reconstruct.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.join(root, "content/.cms");
const modules = JSON.parse(readFileSync(path.join(here, "modules.json"), "utf8"));
const url = process.env.WEBSITE_DATABASE_URL;

function write(data) {
  mkdirSync(out, { recursive: true });
  for (const [mod, names] of Object.entries(modules)) {
    const picked = {};
    for (const n of names) if (data && n in data) picked[n] = data[n];
    writeFileSync(path.join(out, `${mod.replace("/", "__")}.json`), JSON.stringify(picked));
  }
  // When each page last changed (admin panel publishes), for sitemap.xml and article metadata.
  writeFileSync(path.join(out, "lastmod.json"), JSON.stringify(data?.lastmod ?? {}));
  // Content that has no module of its own yet (landing pages).
  writeFileSync(path.join(out, "landing.json"), JSON.stringify(data ? { landingPages: data.landingPages } : {}));
}

if (!url) {
  if (process.env.VERCEL) {
    console.error("cms: WEBSITE_DATABASE_URL is not set. Refusing to build the live site without the admin panel's content.");
    process.exit(1);
  }
  console.warn("cms: WEBSITE_DATABASE_URL not set; building from the content/ files.");
  write(null);
} else {
  const { default: postgres } = await import("postgres");
  const sql = postgres(url, { max: 2, prepare: false, connect_timeout: 15, connection: { search_path: "genetics_website" } });
  try {
    const rows = await sql`select type, key, sort_order, published from entries where archived_at is null and published is not null`;
    const media = await sql`select key, url, alt, width, height, crop, focus, kind from media`;
    if (rows.length < 50) throw new Error(`only ${rows.length} published entries; expected the full site`);
    const changes = await sql`select path, changed_at from page_changes`;
    const data = reconstruct(rows, media);
    data.lastmod = Object.fromEntries(changes.map((c) => [c.path, c.changed_at.toISOString()]));
    write(data);
    console.log(`cms: ${rows.length} published entries and ${media.length} media items from the admin panel.`);
  } finally {
    await sql.end();
  }
}
