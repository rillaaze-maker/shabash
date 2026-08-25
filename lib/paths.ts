/** Subfolder the site is served from — "" at a domain root, "/shabash" in a folder. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Turns a stored image path into one the browser can load.
 *
 * The rule everywhere in this app: stored paths are relative to the site root
 * and carry no base path ("uploads/x.jpg", "demo/moment-01.svg"). The base path
 * is added here, in exactly one place — the backend must never add it, or the
 * folder ends up in the URL twice.
 */
export function resolveImageUrl(url: string): string {
  if (
    url.startsWith("http") ||
    url.startsWith("blob:") ||
    url.startsWith("data:")
  ) {
    return url;
  }

  const clean = url.replace(/^\/+/, "");

  // Tolerate records written before this rule existed, which already include
  // the base path — prefixing those again would 404.
  if (BASE_PATH) {
    const folder = BASE_PATH.replace(/^\/+/, "");
    if (clean === folder || clean.startsWith(`${folder}/`)) {
      return `/${clean}`;
    }
  }

  return `${BASE_PATH}/${clean}`;
}

/** Absolute URL for QR codes and copy-link buttons, base path included. */
export function siteUrl(path: string): string {
  const withBase = `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
  if (typeof window === "undefined") return withBase;
  return `${window.location.origin}${withBase}`;
}
