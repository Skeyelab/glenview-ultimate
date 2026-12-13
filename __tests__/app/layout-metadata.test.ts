import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/font/google', () => ({ Lexend: () => ({ className: 'lexend', variable: '--font-lexend' }) }))
vi.mock('@/components/navbar/get-nav-links', () => ({ getNavLinks: vi.fn(async () => []) }))

describe('root layout metadata', () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL

  afterEach(() => {
    if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL
    else process.env.NEXT_PUBLIC_SITE_URL = original
  })

  it('resolves relative metadata URLs against the bare domain', async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL
    vi.resetModules()
    const { metadata } = await import('@/app/layout')

    expect(metadata.metadataBase?.toString()).toBe('https://glenview-ultimate.org/')
  })
})
