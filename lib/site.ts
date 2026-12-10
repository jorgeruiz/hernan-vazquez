/** Canonical host. The site is served on www; metadataBase and canonicals use this origin. */
export const SITE_URL = "https://www.reumamonterrey.com"

/**
 * Absolute canonical URL for a route.
 * The homepage keeps a trailing slash; every other path does not.
 */
export function canonicalUrl(path: string): string {
  if (path === "" || path === "/") return `${SITE_URL}/`
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`
}
