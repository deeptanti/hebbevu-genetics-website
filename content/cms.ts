/**
 * Content managed in the admin panel (database schema genetics_website).
 *
 * At build time scripts/cms/sync.mjs writes the published content to content/.cms/<module>.json.
 * Each content module reads its own file: `cms("homePage", {...})` returns the published value,
 * or the literal written here when the panel has none (e.g. local work without a database).
 * The literals are also the types: published content must keep their shape.
 *
 * Draft preview: the admin panel's preview box renders pages through /cms-preview, which installs
 * a request-scoped source of drafts (globalThis.__cmsDrafts, server only). Values returned here are
 * then thin proxies that read the draft while that request renders. Everywhere else (every built
 * page, the browser) no source is installed and they read exactly the published value.
 */
type Kind = "array" | "null" | "string" | "number" | "boolean" | "object" | "undefined" | "bigint" | "symbol" | "function";
const kind = (v: unknown): Kind => (Array.isArray(v) ? "array" : v === null ? "null" : typeof v);

type DraftSource = () => Record<string, unknown> | undefined;
const drafts = (): Record<string, unknown> | undefined => (globalThis as { __cmsDrafts?: DraftSource }).__cmsDrafts?.();

const NONE = Symbol("none");
/** The draft at `path` under export `name`, or NONE when this render has no draft for it. */
function draftAt(name: string, path: PropertyKey[]): unknown {
  const all = drafts();
  if (!all || !Object.prototype.hasOwnProperty.call(all, name)) return NONE;
  let v: unknown = all[name];
  for (const k of path) {
    if (v === null || typeof v !== "object") return NONE;
    v = (v as Record<PropertyKey, unknown>)[k];
  }
  return v !== null && typeof v === "object" ? v : NONE;
}

function overlay<T>(name: string, value: T, path: PropertyKey[] = []): T {
  if (value === null || typeof value !== "object") return value;
  const source = (target: object): object => {
    const d = draftAt(name, path);
    return d === NONE || Array.isArray(d) !== Array.isArray(target) ? target : (d as object);
  };
  return new Proxy(value as object, {
    get(target, key) {
      const src = source(target);
      if (src !== target) return Reflect.get(src, key);
      const v = Reflect.get(target, key);
      return typeof key === "symbol" ? v : overlay(name, v, [...path, key]);
    },
    has: (target, key) => Reflect.has(source(target), key),
    ownKeys: (target) => Reflect.ownKeys(source(target)),
    getOwnPropertyDescriptor(target, key) {
      const src = source(target);
      if (src === target) {
        const d = Reflect.getOwnPropertyDescriptor(target, key);
        if (d && "value" in d && typeof key !== "symbol") d.value = overlay(name, d.value, [...path, key]);
        return d;
      }
      const d = Reflect.getOwnPropertyDescriptor(src, key);
      // Proxy rule: a property the target doesn't have (or has as configurable) must be reported configurable.
      const t = Reflect.getOwnPropertyDescriptor(target, key);
      if (d && (!t || t.configurable)) d.configurable = true;
      if (!d && t && !t.configurable) return t;
      return d;
    },
  }) as T;
}

export function cmsReader(data: unknown, module: string) {
  const values = (data ?? {}) as Record<string, unknown>;
  return function cms<T>(name: string, fallback: T): T {
    if (!Object.prototype.hasOwnProperty.call(values, name)) return overlay(name, fallback);
    const value = values[name];
    if (kind(value) !== kind(fallback))
      throw new Error(`Content "${name}" (content/${module}.ts) from the admin panel is a ${kind(value)}; the site expects a ${kind(fallback)}.`);
    return overlay(name, value as T);
  };
}
