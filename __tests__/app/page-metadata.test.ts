import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Metadata } from 'next'
import { getNewsBySlug } from '@/lib/directus'

vi.mock('next/font/google', () => ({ Lexend: () => ({ className: 'lexend', variable: '--font-lexend' }) }))
vi.mock('@/components/navbar/get-nav-links', () => ({ getNavLinks: vi.fn(async () => []) }))
vi.mock('@/lib/directus', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/directus')>()),
  getNewsBySlug: vi.fn(),
}))

const PAGES: Record<string, () => Promise<{ metadata?: Metadata }>> = {
  about: () => import('@/app/about/page'),
  news: () => import('@/app/news/page'),
  register: () => import('@/app/register/layout'),
  schedule: () => import('@/app/schedule/page'),
  shop: () => import('@/app/shop/page'),
  'team-photos': () => import('@/app/team-photos/page'),
  'what-is-ultimate': () => import('@/app/what-is-ultimate/page'),
}

async function siteTitle(): Promise<{ default: string; template: string; description: string }> {
  const { metadata } = await import('@/app/layout')
  const title = metadata.title as { default: string; template: string }
  return { ...title, description: metadata.description as string }
}

describe('page titles and descriptions', () => {
  it('gives every page its own, short enough for a search result', async () => {
    const site = await siteTitle()
    const titles = [site.default]
    const descriptions = [site.description]
    for (const load of Object.values(PAGES)) {
      const { metadata } = await load()
      titles.push(site.template.replace('%s', metadata?.title as string))
      descriptions.push(metadata?.description as string)
    }

    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
    for (const title of titles) {
      expect(title).toContain('Glenview Ultimate')
      expect(title.length, title).toBeLessThanOrEqual(60)
    }
    for (const description of descriptions) expect(description.length, description).toBeLessThanOrEqual(155)
  })
})

describe('news post metadata', () => {
  const params = Promise.resolve({ slug: 'a-post' })

  beforeEach(() => { vi.mocked(getNewsBySlug).mockReset() })

  it('uses the post title and excerpt', async () => {
    vi.mocked(getNewsBySlug).mockResolvedValue({
      id: 1, slug: 'a-post', title: 'A Post', published_at: '2026-10-01', excerpt: 'What happened.', content: '',
    })
    const { generateMetadata } = await import('@/app/news/[slug]/page')

    expect(await generateMetadata({ params })).toEqual({ title: 'A Post', description: 'What happened.' })
  })

  it('falls back to the site metadata without a post or an excerpt', async () => {
    const { generateMetadata } = await import('@/app/news/[slug]/page')
    vi.mocked(getNewsBySlug).mockResolvedValue(null)
    expect(await generateMetadata({ params })).toEqual({})

    vi.mocked(getNewsBySlug).mockResolvedValue({
      id: 1, slug: 'a-post', title: 'A Post', published_at: '2026-10-01', excerpt: null, content: '',
    })
    expect(await generateMetadata({ params })).toEqual({ title: 'A Post' })
  })
})
