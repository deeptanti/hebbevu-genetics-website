import { cmsReader } from "./cms";
import cmsData from "./.cms/page-layouts.json";

const cms = cmsReader(cmsData, "page-layouts");

/**
 * Page layouts: which sections each page has, what the admin panel calls them, and their default
 * order. The admin panel's Page layouts screen reorders and hides them; PageSections renders them.
 * The first section (the hero) always stays first. `fixed` sections bring their own background
 * (dark bands, the ticker, lists of several sections) and are left out of the white/mist alternation.
 * When a developer adds a section to a page, add it here too (PageSections checks in development).
 */
export interface PageSectionDef {
  id: string;
  label: string;
  fixed?: boolean;
  /** Shown only for some items (e.g. a breed with extra notes); the label says when. */
  sometimes?: boolean;
}

export interface PageLayoutDef {
  page: string;
  title: string;
  /** A page to show in the panel's viewer for templates like /breeds/[slug]. */
  sample?: string;
  sections: PageSectionDef[];
}

export interface StoredLayout {
  order: string[];
  hidden: string[];
}

const hero: PageSectionDef = { id: "hero", label: "Hero (top of the page)", fixed: true };
const cta: PageSectionDef = { id: "cta", label: "Call to action band", fixed: true };
const stats: PageSectionDef = { id: "stats", label: "Figures band", fixed: true };

export const PAGE_LAYOUTS: PageLayoutDef[] = [
  {
    page: "/",
    title: "Home",
    sections: [
      hero,
      { id: "ticker", label: "Scrolling ticker (breeds and services)", fixed: true },
      { id: "pillars", label: "Why choose Hebbevu Genetics" },
      { id: "revolution", label: "Founders and the IVF revolution" },
      stats,
      { id: "films", label: "Videos" },
      { id: "press", label: "As featured in (press logos)" },
      { id: "services", label: "Our services" },
      { id: "farm", label: "On the farm (photo strip)" },
      { id: "lab", label: "The lab: seven days from egg to embryo" },
      { id: "breeds", label: "Breeds milk-yield chart" },
      { id: "faq", label: "Frequently asked questions" },
      { id: "contact", label: "Contact" },
      cta,
    ],
  },
  {
    page: "/about",
    title: "About",
    sections: [
      hero,
      { id: "overview", label: "Overview" },
      { id: "vision", label: "Vision and mission" },
      stats,
      { id: "access", label: "Access to elite genetics" },
      { id: "why", label: "Why Hebbevu Genetics" },
      { id: "films", label: "Videos" },
      { id: "more", label: "More about us (links)" },
      cta,
    ],
  },
  {
    page: "/about/story",
    title: "About: Our story",
    sections: [hero, { id: "founders-brief", label: "Founder's brief" }, { id: "access", label: "Access" }, { id: "films", label: "Videos" }, { id: "origins", label: "Origins (videos)" }, cta],
  },
  {
    page: "/about/team",
    title: "About: Team",
    sections: [hero, { id: "team", label: "Team members" }, { id: "podcast", label: "Podcast (videos)" }, { ...stats, label: "Milestones band" }, { id: "commitment", label: "Our commitment" }, cta],
  },
  {
    page: "/about/farm",
    title: "About: The farm",
    sections: [hero, { id: "numbers", label: "The farm in numbers" }, { id: "housing", label: "Housing and care" }, { id: "films", label: "Videos" }, { id: "visit", label: "Visit the farm" }, cta],
  },
  {
    page: "/about/partners",
    title: "About: Partners",
    sections: [hero, { id: "brazil", label: "Brazil partnership" }, { id: "links", label: "Partner links" }, { id: "films", label: "Videos" }, { id: "world", label: "Around the world (shorts)" }, cta],
  },
  {
    page: "/about/gallery",
    title: "About: Gallery",
    sections: [hero, { id: "photos", label: "Photos" }, { id: "videos", label: "Videos" }, { id: "youtube", label: "YouTube films" }, cta],
  },
  {
    page: "/about/news",
    title: "About: In the news",
    sections: [hero, { id: "stories", label: "Press stories", fixed: true }, { id: "media", label: "Media enquiries" }],
  },
  {
    page: "/services",
    title: "Services",
    sections: [hero, { id: "paths", label: "Choose your path" }, { id: "support", label: "Embryo transfer support" }, { id: "guidelines", label: "Service guidelines" }, { id: "why", label: "Why Hebbevu Genetics" }, cta],
  },
  {
    page: "/services/ivf-your-donors",
    title: "Services: IVF with your donors",
    sections: [hero, { id: "why-ivf", label: "Why IVF" }, { id: "includes", label: "What's included" }, { id: "fit", label: "Is it right for you" }, cta],
  },
  {
    page: "/services/buy-embryos",
    title: "Services: Buy embryos",
    sections: [hero, { id: "products", label: "Embryo types" }, { id: "herd", label: "Our own indigenous herd" }, { id: "compare", label: "Service guidelines" }, cta],
  },
  {
    page: "/services/buy-embryos/[product]",
    title: "Services: Sex-sorted and normal embryo pages",
    sample: "/services/buy-embryos/sex-sorted",
    sections: [hero, { id: "benefits", label: "Benefits" }, { id: "options", label: "Options" }, { id: "other", label: "The other embryo type and guidelines" }, cta],
  },
  {
    page: "/services/embryo-transfer",
    title: "Services: Embryo transfer",
    sections: [hero, { id: "includes", label: "What's included" }, { id: "surrogates", label: "Surrogates" }, { id: "checks", label: "Pregnancy checks" }, cta],
  },
  {
    page: "/services/is-ivf-right-for-you",
    title: "Services: Is IVF right for you",
    sections: [hero, { id: "honesty", label: "An honest answer" }, { id: "compare", label: "IVF compared" }, { id: "breed-questions", label: "Questions about breeds" }, cta],
  },
  {
    page: "/services/pricing",
    title: "Services: Pricing",
    sections: [hero, { id: "factors", label: "What affects the price" }, { id: "matrix", label: "Price guide" }, { id: "basics", label: "The basics" }, cta],
  },
  {
    page: "/the-lab",
    title: "The Lab",
    sections: [hero, { id: "lab-stats", label: "Lab figures" }, { id: "inside", label: "Inside the lab" }, { id: "trace", label: "Traceability" }, cta],
  },
  {
    page: "/the-lab/how-ivf-works",
    title: "The Lab: How IVF works",
    sections: [hero, { id: "pipeline", label: "The pipeline" }, { id: "cycle", label: "Seven-day cycle" }, { id: "checks", label: "Pregnancy checks" }, cta],
  },
  {
    page: "/the-lab/facility",
    title: "The Lab: Facility",
    sections: [hero, { id: "areas", label: "Facility areas" }, { id: "lab-site", label: "The lab site" }, cta],
  },
  {
    page: "/the-lab/results",
    title: "The Lab: Results",
    sections: [hero, { id: "method", label: "How we measure conception" }, { id: "trace", label: "Traceability" }, cta],
  },
  {
    page: "/breeds",
    title: "Breeds",
    sections: [hero, { id: "breed-grid", label: "All breeds" }, { id: "breed-chart", label: "Milk-yield chart" }, { id: "breed-selection", label: "Choosing a breed" }, cta],
  },
  {
    page: "/breeds/[slug]",
    title: "Breed pages (every breed)",
    sample: "/breeds/gir",
    sections: [
      hero,
      { id: "glance", label: "At a glance" },
      { id: "profile", label: "Breed profile" },
      { id: "breed-detail", label: "Breed details", sometimes: true },
      { id: "strengths", label: "Strengths" },
      { id: "world", label: "Around the world", sometimes: true },
      { id: "records", label: "Records" },
      { id: "notes", label: "Notes" },
      { id: "questions", label: "Questions to ask" },
      { id: "related", label: "Related breeds", sometimes: true },
      { id: "sources", label: "Sources" },
      cta,
    ],
  },
  {
    page: "/breeds/compare",
    title: "Breeds: Compare",
    sections: [hero, { id: "compare-table", label: "Comparison table" }, { id: "compare-chart", label: "Milk-yield chart" }, cta],
  },
  {
    page: "/knowledge",
    title: "Knowledge",
    sections: [hero, { id: "start", label: "Start here" }, { id: "topics", label: "Articles by topic", fixed: true }, { id: "quick-answers", label: "Quick answers" }, cta],
  },
  {
    page: "/knowledge/[slug]",
    title: "Article pages (every article)",
    sample: "/knowledge/why-gir-cows-are-the-backbone",
    sections: [hero, { id: "article", label: "Article text" }, { id: "related", label: "Related articles", sometimes: true }, cta],
  },
  { page: "/knowledge/faqs", title: "Knowledge: FAQs", sections: [hero, { id: "faqs", label: "Questions" }, cta] },
  { page: "/knowledge/glossary", title: "Knowledge: Glossary", sections: [hero, { id: "terms", label: "Terms" }, cta] },
  { page: "/contact", title: "Contact", sections: [hero, { id: "details", label: "Contact details" }, { id: "visit", label: "Visit us" }, cta] },
  { page: "/book", title: "Book a consultation", sections: [hero, { id: "form-heading", label: "Booking form" }, { id: "next", label: "What happens next" }, cta] },
];

/** Published layouts from the admin panel, by page. */
export const pageLayouts = cms("pageLayouts", {} as Record<string, StoredLayout>);

export function layoutDef(page: string): PageLayoutDef {
  const def = PAGE_LAYOUTS.find((p) => p.page === page);
  if (!def) throw new Error(`No layout for ${page} in content/page-layouts.ts`);
  return def;
}

/**
 * The order to render: the hero first, then the stored order (unknown ids dropped), with sections
 * the stored order doesn't know yet (added to the code later) after their default predecessor.
 * `custom` is false when the result is exactly the default, so the page renders as designed.
 */
export function resolveLayout(def: PageLayoutDef, stored?: StoredLayout): { order: PageSectionDef[]; custom: boolean } {
  const [first, ...rest] = def.sections;
  if (!stored) return { order: def.sections, custom: false };
  const byId = new Map(rest.map((s) => [s.id, s]));
  const ids: string[] = [];
  for (const id of stored.order ?? []) if (byId.has(id) && !ids.includes(id)) ids.push(id);
  rest.forEach((s, i) => {
    if (ids.includes(s.id)) return;
    const prev = rest.slice(0, i).reverse().find((p) => ids.includes(p.id));
    ids.splice(prev ? ids.indexOf(prev.id) + 1 : 0, 0, s.id);
  });
  const hidden = new Set(stored.hidden ?? []);
  const order = [first, ...ids.filter((id) => !hidden.has(id)).map((id) => byId.get(id)!)];
  const custom = order.length !== def.sections.length || order.some((s, i) => s.id !== def.sections[i].id);
  return { order, custom };
}
