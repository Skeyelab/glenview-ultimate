import { afterEach, describe, expect, it } from 'vitest'
import { getSiteUrl, SITE_URL_DEFAULT } from '@/lib/site-url'

describe('getSiteUrl', () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL

  afterEach(() => {
    if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL
    else process.env.NEXT_PUBLIC_SITE_URL = original
  })

  // Google indexes the bare domain (www 302s to it), so every absolute URL we
  // publish - sitemap, robots.txt, metadataBase - must use it too.
  it('defaults to the bare domain, not www', () => {
    delete process.env.NEXT_PUBLIC_SITE_URL
    expect(SITE_URL_DEFAULT).toBe('https://glenview-ultimate.org')
    expect(getSiteUrl()).toBe('https://glenview-ultimate.org')
  })

  it('uses NEXT_PUBLIC_SITE_URL when set, without trailing slashes', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://staging.example.org//'
    expect(getSiteUrl()).toBe('https://staging.example.org')
  })

  it('falls back to the default when NEXT_PUBLIC_SITE_URL is blank', () => {
    process.env.NEXT_PUBLIC_SITE_URL = '  '
    expect(getSiteUrl()).toBe('https://glenview-ultimate.org')
  })

  // metadataBase does new URL(getSiteUrl()) at module load; a value without a
  // scheme would throw there and take every page down.
  it('falls back to the default when NEXT_PUBLIC_SITE_URL is not an http(s) URL', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'glenview-ultimate.org'
    expect(getSiteUrl()).toBe('https://glenview-ultimate.org')
  })
})
