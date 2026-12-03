import "server-only";
import { createHash } from "node:crypto";
import { cache } from "react";
import postgres from "postgres";
import { reconstruct } from "@/scripts/cms/reconstruct.mjs";

/**
 * Drafts for the admin panel's preview box (/cms-preview?draft=<pass>). The panel issues a
 * short-lived pass; only its SHA-256 is stored. With a valid pass, the current drafts of every
 * entry are rebuilt into the content exports, exactly as the build does with published content.
 * Read-only database role; nothing here can change the live site.
 */
let client: ReturnType<typeof postgres> | null = null;
function sql() {
  const url = process.env.WEBSITE_DATABASE_URL;
  if (!url) throw new Error("WEBSITE_DATABASE_URL is not set");
  // max_pipeline 1: the Supabase transaction pooler never answers pipelined queries.
  // (postgres 3.4 supports it but its types don't list it.)
  const options = { max: 3, max_pipeline: 1, prepare: false, idle_timeout: 20, connect_timeout: 10, connection: { search_path: "genetics_website" } };
  client ??= postgres(url, options as postgres.Options<Record<string, postgres.PostgresType>>);
  return client;
}

export async function validPass(pass: string | undefined): Promise<boolean> {
  if (!pass || !/^[A-Za-z0-9_-]{20,100}$/.test(pass)) return false;
  const hash = createHash("sha256").update(pass).digest("hex");
  const [row] = await sql()`select 1 from preview_tokens where token_hash = ${hash} and expires_at > now()`;
  return Boolean(row);
}

export async function loadDrafts(): Promise<Record<string, unknown>> {
  const db = sql();
  const [rows, media] = await Promise.all([
    db`select type, key, sort_order, draft as published from entries where archived_at is null`,
    db`select key, url, alt, width, height, crop, focus, kind from media`,
  ]);
  return reconstruct(rows as unknown as Parameters<typeof reconstruct>[0], media as unknown as Record<string, unknown>[]);
}

/** Request-scoped: the drafts this preview render reads (content/cms.ts looks them up through globalThis). */
export const draftStore = cache((): { data?: Record<string, unknown> } => ({}));

const g = globalThis as { __cmsDrafts?: () => Record<string, unknown> | undefined };
g.__cmsDrafts ??= () => draftStore().data;
