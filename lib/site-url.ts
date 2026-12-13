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
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const url = fromEnv !== undefined && fromEnv !== "" ? fromEnv : SITE_URL_DEFAULT;
  return url.replace(/\/+$/, "");
}
