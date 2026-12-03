"use client";

import { useEffect } from "react";

/**
 * In the admin panel's preview box: keeps the scroll position when the box reloads with new
 * drafts, and scrolls to a section when the panel asks (postMessage {cmsScrollTo: "<section id>"}).
 * Scrolling is all it can do.
 */
export function PreviewHelper({ path }: { path: string }) {
  useEffect(() => {
    const key = `cms-preview-scroll:${path}`;
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem(key);
    } catch {}
    if (saved) requestAnimationFrame(() => window.scrollTo(0, Number(saved)));
    let t: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        try {
          sessionStorage.setItem(key, String(window.scrollY));
        } catch {}
      }, 150);
    };
    const onMessage = (e: MessageEvent) => {
      const id = (e.data as { cmsScrollTo?: unknown } | null)?.cmsScrollTo;
      if (typeof id !== "string" || !/^[\w-]{1,60}$/.test(id)) return;
      const el = document.querySelector(`[aria-labelledby="${id}"]`) ?? document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("message", onMessage);
    };
  }, [path]);
  return null;
}
