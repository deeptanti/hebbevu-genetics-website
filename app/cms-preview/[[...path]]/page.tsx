import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { layoutDef, type StoredLayout } from "@/content/page-layouts";
import { setPreviewLayout } from "@/lib/layout-preview";
import { PreviewHelper } from "./PreviewHelper";
import { draftStore, loadDrafts, validPass } from "@/lib/draft-content";

/**
 * The admin panel's layout viewer: renders a page with an unsaved section order.
 * /cms-preview/about?layout={"order":[...],"hidden":[...]}&draft=<pass>. Rendered per request,
 * never indexed. Without a valid pass from the panel it shows published content only.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

type PageModule = { default: unknown };
type PageComponent = ComponentType<{ params: Promise<Record<string, string>>; searchParams: Promise<Record<string, string>> }>;
type Route = { pattern: RegExp; layout: string; load: () => Promise<PageModule>; params?: (m: RegExpMatchArray) => Record<string, string> };

const ROUTES: Route[] = [
  { pattern: /^\/$/, layout: "/", load: () => import("@/app/page") },
  { pattern: /^\/about$/, layout: "/about", load: () => import("@/app/about/page") },
  { pattern: /^\/about\/story$/, layout: "/about/story", load: () => import("@/app/about/story/page") },
  { pattern: /^\/about\/team$/, layout: "/about/team", load: () => import("@/app/about/team/page") },
  { pattern: /^\/about\/farm$/, layout: "/about/farm", load: () => import("@/app/about/farm/page") },
  { pattern: /^\/about\/partners$/, layout: "/about/partners", load: () => import("@/app/about/partners/page") },
  { pattern: /^\/about\/gallery$/, layout: "/about/gallery", load: () => import("@/app/about/gallery/page") },
  { pattern: /^\/about\/news$/, layout: "/about/news", load: () => import("@/app/about/news/page") },
  { pattern: /^\/services$/, layout: "/services", load: () => import("@/app/services/page") },
  { pattern: /^\/services\/ivf-your-donors$/, layout: "/services/ivf-your-donors", load: () => import("@/app/services/ivf-your-donors/page") },
  { pattern: /^\/services\/buy-embryos$/, layout: "/services/buy-embryos", load: () => import("@/app/services/buy-embryos/page") },
  { pattern: /^\/services\/buy-embryos\/sex-sorted$/, layout: "/services/buy-embryos/[product]", load: () => import("@/app/services/buy-embryos/sex-sorted/page") },
  { pattern: /^\/services\/buy-embryos\/conventional$/, layout: "/services/buy-embryos/[product]", load: () => import("@/app/services/buy-embryos/conventional/page") },
  { pattern: /^\/services\/embryo-transfer$/, layout: "/services/embryo-transfer", load: () => import("@/app/services/embryo-transfer/page") },
  { pattern: /^\/services\/is-ivf-right-for-you$/, layout: "/services/is-ivf-right-for-you", load: () => import("@/app/services/is-ivf-right-for-you/page") },
  { pattern: /^\/services\/pricing$/, layout: "/services/pricing", load: () => import("@/app/services/pricing/page") },
  { pattern: /^\/the-lab$/, layout: "/the-lab", load: () => import("@/app/the-lab/page") },
  { pattern: /^\/the-lab\/how-ivf-works$/, layout: "/the-lab/how-ivf-works", load: () => import("@/app/the-lab/how-ivf-works/page") },
  { pattern: /^\/the-lab\/facility$/, layout: "/the-lab/facility", load: () => import("@/app/the-lab/facility/page") },
  { pattern: /^\/the-lab\/results$/, layout: "/the-lab/results", load: () => import("@/app/the-lab/results/page") },
  { pattern: /^\/breeds$/, layout: "/breeds", load: () => import("@/app/breeds/page") },
  { pattern: /^\/breeds\/compare$/, layout: "/breeds/compare", load: () => import("@/app/breeds/compare/page") },
  { pattern: /^\/breeds\/([\w-]+)$/, layout: "/breeds/[slug]", load: () => import("@/app/breeds/[slug]/page"), params: (m) => ({ slug: m[1] }) },
  { pattern: /^\/knowledge$/, layout: "/knowledge", load: () => import("@/app/knowledge/page") },
  { pattern: /^\/knowledge\/faqs$/, layout: "/knowledge/faqs", load: () => import("@/app/knowledge/faqs/page") },
  { pattern: /^\/knowledge\/glossary$/, layout: "/knowledge/glossary", load: () => import("@/app/knowledge/glossary/page") },
  { pattern: /^\/knowledge\/([\w-]+)$/, layout: "/knowledge/[slug]", load: () => import("@/app/knowledge/[slug]/page"), params: (m) => ({ slug: m[1] }) },
  { pattern: /^\/contact$/, layout: "/contact", load: () => import("@/app/contact/page") },
  { pattern: /^\/book$/, layout: "/book", load: () => import("@/app/book/page") },
];

function parseLayout(raw: string | string[] | undefined): StoredLayout | undefined {
  if (typeof raw !== "string") return undefined;
  try {
    const v = JSON.parse(raw) as Partial<StoredLayout>;
    const ids = (x: unknown) => (Array.isArray(x) ? x.filter((i): i is string => typeof i === "string").slice(0, 50) : []);
    return { order: ids(v.order), hidden: ids(v.hidden) };
  } catch {
    return undefined;
  }
}

export default async function CmsPreview({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { path = [] } = await params;
  const query = await searchParams;
  const target = "/" + path.join("/");
  const route = ROUTES.map((r) => ({ r, m: target.match(r.pattern) })).find((x) => x.m);
  if (!route) notFound();
  layoutDef(route.r.layout);
  const layout = parseLayout(query.layout);
  if (layout) setPreviewLayout(route.r.layout, layout);
  if (typeof query.draft === "string" && (await validPass(query.draft))) draftStore().data = await loadDrafts();
  const Page = (await route.r.load()).default as PageComponent;
  return (
    <>
      <PreviewHelper path={target} />
      <Page params={Promise.resolve(route.r.params?.(route.m!) ?? {})} searchParams={Promise.resolve({})} />
    </>
  );
}
