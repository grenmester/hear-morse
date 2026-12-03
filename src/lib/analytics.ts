import type { BeforeSendEvent } from '@vercel/analytics/react'

/** Vercel Analytics hook: drops the query string, so it only ever sees which page was viewed. */
export function withoutQuery<T extends Pick<BeforeSendEvent, 'url'>>(event: T): T {
  const url = new URL(event.url)
  url.search = ''
  return { ...event, url: url.toString() }
}
