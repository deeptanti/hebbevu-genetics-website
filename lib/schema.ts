import type { FaqItem } from "@/content/types";
import { press, type PressItem } from "@/content/press";
import { contact, site, socials } from "@/content/site";
import { uploadDates, youtubeThumb, youtubeWatchUrl, type Video } from "@/content/videos";

/**
 * schema.org JSON-LD builders, following Google Search Central's structured data guides
 * (checked Nov 2026). Notes from those docs:
 * - Organization/LocalBusiness and WebSite belong on the home page only.
 * - BreadcrumbList is shown as a rich result on desktop.
 * - FAQ rich results were retired in May 2026. FAQPage markup is kept on the FAQ page because
 *   it is valid schema.org, matches visible content and is still read by other search engines.
 * Everything marked up here must also be visible on the page.
 */

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

export const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: site.name,
    description:
      "South India’s first private cattle IVF lab, offering IVF embryo production, embryo transfer, surrogate management and elite indigenous cattle embryos.",
    url: site.url,
    logo: abs("/brand/logo-stacked.png"),
    image: abs("/photos/farm/aerial.jpg"),
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "46/1C Chinnamanthur, Roddam Mandal, Reynadu Farm, Cholemarri Chinnamanthur",
      addressLocality: "Sri Sathya Sai",
      addressRegion: "Andhra Pradesh",
      postalCode: "515124",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: contact.geo.latitude, longitude: contact.geo.longitude },
    hasMap: contact.mapsHref,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: contact.opens,
      closes: contact.closes,
    },
    // Clients worldwide (confirmed by the client, Nov 2026); matches the Business Profile.
    areaServed: { "@type": "Place", name: "Worldwide" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phoneHref.replace("tel:", ""),
      email: contact.email,
      contactType: "customer service",
    },
    sameAs: [...socials.map((s) => s.href), contact.mapsHref],
    // Independent coverage helps search and AI engines tie the brand to its claims.
    subjectOf: press.map(pressWork),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    // Google's site name (shown above the result instead of the domain) comes from this.
    // No alternateName: listing the bare domain told Google the domain was a valid name,
    // and "Hebbevu" alone is the parent company (hebbevu.com). url matches the canonical.
    name: site.name,
    url: site.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      // The last crumb is the current page; Google uses the page URL when `item` is omitted.
      ...(it.href ? { item: abs(it.href) } : {}),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; image?: string; modified?: Date }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    ...(a.image ? { image: [abs(a.image)] } : {}),
    ...(a.modified ? { dateModified: a.modified.toISOString() } : {}),
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": ORG_ID, "@type": "Organization", name: site.name, logo: abs("/brand/logo-stacked.png") },
  };
}

/** "1:12:03" or "13:31" -> ISO 8601 duration ("PT1H12M3S"). */
function isoDuration(d?: string) {
  if (!d) return undefined;
  const [s = 0, m = 0, h = 0] = d.split(":").map(Number).reverse();
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s}S`;
}

/**
 * VideoObject for an embedded YouTube film or Short, so the page can show in Google's video
 * results and the Search Console "Video pages" report. Returns null without an upload date
 * (Google requires one): add new videos to uploadDates in content/videos.ts.
 */
export function videoSchema(v: Video) {
  const uploadDate = uploadDates[v.id];
  if (!uploadDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.note ?? v.title,
    thumbnailUrl: [abs(youtubeThumb(v)), `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`],
    uploadDate,
    ...(isoDuration(v.duration) ? { duration: isoDuration(v.duration) } : {}),
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    url: youtubeWatchUrl(v),
    publisher: { "@id": ORG_ID },
  };
}

/** A press item as a schema.org NewsArticle or VideoObject published by the outlet. */
function pressWork(p: PressItem) {
  const common = {
    url: p.url,
    datePublished: p.date,
    publisher: { "@type": "Organization", name: p.outlet },
    about: { "@id": ORG_ID },
  };
  return p.kind === "video"
    ? { "@type": "VideoObject", name: p.headline, description: p.headline, uploadDate: p.date, thumbnailUrl: p.image ? abs(p.image) : undefined, ...common }
    : { "@type": "NewsArticle", headline: p.headline, ...(p.image ? { image: abs(p.image) } : {}), ...common };
}

/** /about/news: the coverage as an ItemList on a CollectionPage. */
export function pressPageSchema(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: abs(path),
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: press.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: pressWork(p) })),
    },
  };
}
