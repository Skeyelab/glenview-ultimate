import { describe, expect, it } from 'vitest'
import { POSTHOG_KEY, posthogInitScript } from '@/lib/posthog'

describe('posthog', () => {
  it('uses the Owned Sites project key', () => {
    expect(POSTHOG_KEY).toBe('phc_uzsUUTbN2k3EJVDvtTGBtrRgPmdWrRxzxbLZcsw7Vvm4')
  })

  it('counts pageviews only: no autocapture, no session recording, no person profiles', () => {
    const script = posthogInitScript(POSTHOG_KEY)
    expect(script).toContain("posthog.init('phc_uzsUUTbN2k3EJVDvtTGBtrRgPmdWrRxzxbLZcsw7Vvm4'")
    expect(script).toContain("api_host: 'https://us.i.posthog.com'")
    expect(script).toContain('autocapture: false')
    expect(script).toContain('disable_session_recording: true')
    expect(script).toContain("person_profiles: 'identified_only'")
    expect(script).toContain('capture_pageview: true')
  })
})
