import { describe, expect, it, vi } from 'vitest'

vi.mock('next/font/google', () => ({ Lexend: () => ({ className: 'lexend', variable: '--font-lexend' }) }))
vi.mock('@/components/navbar/get-nav-links', () => ({ getNavLinks: vi.fn(async () => []) }))

describe('root layout metadata', () => {
  it('resolves relative metadata URLs against the bare domain', async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL
    vi.resetModules()
    const { metadata } = await import('@/app/layout')

    expect(metadata.metadataBase?.toString()).toBe('https://glenview-ultimate.org/')
  })
})
