/**
 * Content managed in the admin panel (database schema genetics_website).
 *
 * At build time scripts/cms/sync.mjs writes the published content to content/.cms/<module>.json.
 * Each content module reads its own file: `cms("homePage", {...})` returns the published value,
 * or the literal written here when the panel has none (e.g. local work without a database).
 * The literals are also the types: published content must keep their shape.
 */
type Kind = "array" | "null" | "string" | "number" | "boolean" | "object" | "undefined" | "bigint" | "symbol" | "function";
const kind = (v: unknown): Kind => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);

export function cmsReader(data: unknown, module: string) {
  const values = (data ?? {}) as Record<string, unknown>;
  return function cms<T>(name: string, fallback: T): T {
    if (!Object.prototype.hasOwnProperty.call(values, name)) return fallback;
    const value = values[name];
    if (kind(value) !== kind(fallback))
      throw new Error(`Content "${name}" (content/${module}.ts) from the admin panel is a ${kind(value)}; the site expects a ${kind(fallback)}.`);
    return value as T;
  };
}
