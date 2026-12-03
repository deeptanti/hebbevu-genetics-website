import { Fragment, type ReactNode } from "react";
import { layoutDef, pageLayouts, resolveLayout } from "@/content/page-layouts";
import { previewLayout } from "@/lib/layout-preview";

/**
 * Renders a page's sections in the order chosen in the admin panel (Page layouts).
 *
 * `page` is the page's key in content/page-layouts.ts, which lists its sections, their labels and
 * the default order. The hero always stays first. A page in its default order renders exactly as
 * designed; once the team reorders or hides sections, light sections alternate white and mist
 * automatically so two grey sections never touch. Dark bands (stats, CTA) keep their own ground.
 */
export function PageSections({ page, sections }: { page: string; sections: Record<string, ReactNode> }) {
  const def = layoutDef(page);
  if (process.env.NODE_ENV !== "production") {
    const known = new Set(def.sections.map((s) => s.id));
    for (const id of Object.keys(sections)) if (!known.has(id)) throw new Error(`Section "${id}" of ${page} is not listed in content/page-layouts.ts`);
    for (const id of known) if (!(id in sections)) throw new Error(`Section "${id}" of ${page} is listed in content/page-layouts.ts but not rendered`);
  }
  const { order, custom } = resolveLayout(def, previewLayout(page) ?? pageLayouts[page]);
  let light = 0;
  return (
    <>
      {order.map((s) => {
        const node = sections[s.id];
        if (node === null || node === undefined || node === false) return null;
        if (!custom || s.fixed) return <Fragment key={s.id}>{node}</Fragment>;
        const tone = light++ % 2 === 0 ? "white" : "mist";
        return (
          <div key={s.id} className={`tone-slot tone-slot-${tone}`}>
            {node}
          </div>
        );
      })}
    </>
  );
}
