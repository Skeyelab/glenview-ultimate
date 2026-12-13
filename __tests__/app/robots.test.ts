import { afterEach, describe, expect, it } from 'vitest'
import robots from '@/app/robots'

describe('robots', () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL

  afterEach(() => {
    if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL
    else process.env.NEXT_PUBLIC_SITE_URL = original
  })

  it('allows all crawlers and points them at the bare-domain sitemap', () => {
    delete process.env.NEXT_PUBLIC_SITE_URL
    const result = robots()

    expect(result.rules).toEqual({ userAgent: '*', allow: '/' })
    expect(result.sitemap).toBe('https://glenview-ultimate.org/sitemap.xml')
  })

  it('follows NEXT_PUBLIC_SITE_URL', () => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://staging.example.org/'
    expect(robots().sitemap).toBe('https://staging.example.org/sitemap.xml')
  })
})
