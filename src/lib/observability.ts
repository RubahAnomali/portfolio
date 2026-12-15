import { inject, pageview } from '@vercel/analytics'
import { injectSpeedInsights } from '@vercel/speed-insights'

function stripUrlDetails<Event extends { url: string }>(event: Event): Event {
  const url = new URL(event.url, window.location.origin)
  url.search = ''
  url.hash = ''
  return { ...event, url: url.href }
}

if (import.meta.env.PROD && import.meta.env.VITE_VERCEL_ENV === 'production') {
  const path = window.location.pathname

  // Slides change the URL hash as the visitor scrolls. Count the document once.
  inject({ disableAutoTrack: true, beforeSend: stripUrlDetails })
  pageview({ path, route: path })
  injectSpeedInsights({ route: path, softNavs: false, beforeSend: stripUrlDetails })
}
