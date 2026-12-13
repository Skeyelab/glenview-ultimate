/**
 * The site's public origin, used for every absolute URL we publish
 * (sitemap.xml, robots.txt, metadataBase, the webcal subscribe link).
 *
 * The default is the bare domain because that is the one Google indexes:
 * www.glenview-ultimate.org redirects to it. Set NEXT_PUBLIC_SITE_URL only to
 * point a staging or preview deploy somewhere else.
 */
export const SITE_URL_DEFAULT = "https://glenview-ultimate.org";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ?? "";
  // A value that isn't an absolute http(s) URL would make `new URL()` in the
  // root layout's metadataBase throw on every page, so ignore it.
  return /^https?:\/\/[^/]+/.test(fromEnv) ? fromEnv : SITE_URL_DEFAULT;
}
