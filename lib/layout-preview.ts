import { cache } from "react";
import type { StoredLayout } from "@/content/page-layouts";

/**
 * Request-scoped layout override for /cms-preview: the admin panel's viewer renders a page
 * with an unsaved order. Static pages never set it, so they always use the published layout.
 */
const store = cache((): { layouts: Record<string, StoredLayout> } => ({ layouts: {} }));

export function setPreviewLayout(page: string, layout: StoredLayout) {
  store().layouts[page] = layout;
}

export function previewLayout(page: string): StoredLayout | undefined {
  return store().layouts[page];
}
