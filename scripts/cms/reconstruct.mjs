/**
 * Turns the admin panel's published rows (schema genetics_website) back into the exact values
 * the content/ modules export. Pure: no I/O. Used by scripts/cms/sync.mjs at build time.
 *
 * Collections become arrays in panel order; sections are one export each; tokens like {{phone}}
 * are filled in; photos come from the media table.
 */

/** Collection type -> export name. Services are separate exports, one per slug. */
export const LISTS = {
  article: "articles",
  breed: "breeds",
  breed_profile: "breedProfiles",
  team_member: "team",
  faq_group: "faqGroups",
  glossary_term: "glossary",
  press_item: "press",
  press_story: "pressStories",
};
export const SERVICE_EXPORTS = {
  "ivf-your-donors": "ivfYourDonors",
  "buy-embryos": "buyEmbryos",
  "sex-sorted": "sexSorted",
  conventional: "conventional",
  "embryo-transfer": "embryoTransfer",
};

const TOKEN = /\{\{\s*(phone|email|whatsapp|stat)(?::([\w-]+))?\s*\}\}/g;

function fill(value, ctx) {
  if (typeof value === "string")
    return value.replace(TOKEN, (whole, name, arg) => {
      if (name === "phone") return ctx.contact.phoneDisplay ?? whole;
      if (name === "email") return ctx.contact.email ?? whole;
      if (name === "whatsapp") return ctx.contact.whatsappHref ?? whole;
      if (name === "stat" && arg && ctx.stats[arg] !== undefined) return ctx.stats[arg];
      return whole;
    });
  if (Array.isArray(value)) return value.map((v) => fill(v, ctx));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, ctx)]));
  return value;
}

/**
 * @param {{type:string,key:string,sort_order:number,published:any}[]} rows  published, not archived
 * @param {{key:string,url:string,alt:string,width:number|null,height:number|null,crop:string|null,focus:string|null,kind?:string}[]} media
 */
export function reconstruct(rows, media) {
  rows = [...rows].sort((a, b) => a.sort_order - b.sort_order || a.key.localeCompare(b.key));
  const section = (k) => rows.find((r) => r.type === "section" && r.key === k)?.published;
  const contact = section("contact") ?? {};
  const statRows = rows.filter((r) => r.type === "stat");
  // Stat values may themselves hold tokens only of the plain kind; resolve with contact only.
  const ctx = { contact, stats: Object.fromEntries(statRows.map((r) => [r.key, String(r.published?.value ?? "")])) };

  const out = {};
  for (const [type, name] of Object.entries(LISTS)) out[name] = rows.filter((r) => r.type === type).map((r) => fill(r.published, ctx));
  out.videos = Object.fromEntries(rows.filter((r) => r.type === "video").map((r) => [r.key, fill(r.published, ctx)]));
  out.stats = Object.fromEntries(statRows.map((r) => [r.key, fill(r.published, ctx)]));
  for (const r of rows.filter((r) => r.type === "service")) {
    const name = SERVICE_EXPORTS[r.key];
    if (name) out[name] = fill(r.published, ctx);
  }
  for (const r of rows.filter((r) => r.type === "section")) out[r.key] = fill(r.published, ctx);

  // Page layouts (section order and visibility), by page.
  out.pageLayouts = Object.fromEntries(rows.filter((r) => r.type === "layout").map((r) => [r.key, r.published]));

  out.landingPages = rows.filter((r) => r.type === "landing_page").map((r) => ({ slug: r.key, ...fill(r.published, ctx) }));

  out.photos = Object.fromEntries(
    media.map((m) => {
      const p = { src: m.url, alt: m.alt ?? "", width: m.width ?? 0, height: m.height ?? 0 };
      if (m.focus) p.focus = m.focus;
      if (m.crop) p.crop = m.crop;
      if (m.kind === "video") p.kind = "video";
      return [m.key, p];
    }),
  );
  return out;
}
