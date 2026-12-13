import { describe, expect, it } from 'vitest'
import { POSTHOG_KEY, POSTHOG_OPTIONS, posthogInitScript } from '@/lib/posthog'

describe('posthog', () => {
  it('uses the Owned Sites project key', () => {
    expect(POSTHOG_KEY).toBe('phc_uzsUUTbN2k3EJVDvtTGBtrRgPmdWrRxzxbLZcsw7Vvm4')
  })

  it('counts page views only, with no cookies, recordings, profiles or project-level extras', () => {
    expect(POSTHOG_OPTIONS).toEqual({
      api_host: 'https://us.i.posthog.com',
      persistence: 'memory',
      cookieless_mode: 'always',
      autocapture: false,
      capture_pageview: 'history_change',
      capture_pageleave: false,
      disable_session_recording: true,
      disable_surveys: true,
      person_profiles: 'identified_only',
      enable_heatmaps: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      capture_performance: false,
      capture_exceptions: false,
    })
  })

  it('builds a script that parses and passes exactly those options', () => {
    const script = posthogInitScript()
    expect(() => new Function(script)).not.toThrow()
    expect(script).toContain(`posthog.init(${JSON.stringify(POSTHOG_KEY)}, ${JSON.stringify(POSTHOG_OPTIONS)});`)
  })
})
