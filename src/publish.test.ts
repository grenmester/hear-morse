import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { COURSE } from './content/course'
import { PAGES, pageMeta } from './content/pages'
import { SITE } from './content/site'
import { withoutQuery } from './lib/analytics'
import { pageHtml } from './lib/pageHtml'

const read = (path: string) => readFileSync(path, 'utf8')

test('the sitemap lists every page people should find', () => {
  const listed = [...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  expect(listed).toEqual(PAGES.map((p) => SITE.url + p))
  expect(PAGES).toHaveLength(5 + COURSE.length)
})

test('every page has its own title and description, short enough for search results', () => {
  const metas = PAGES.map(pageMeta)
  expect(new Set(metas.map((m) => m.title)).size).toBe(PAGES.length)
  expect(new Set(metas.map((m) => m.description)).size).toBe(PAGES.length)
  for (const m of metas) {
    expect(m.title.length, m.title).toBeLessThanOrEqual(60)
    expect(m.description.length, m.description).toBeLessThanOrEqual(160)
  }
})

test.each(['/', '/translate', '/learn/31'])('the HTML served for %s describes that page before any script runs', (path) => {
  const page = new DOMParser().parseFromString(pageHtml(read('index.html'), path), 'text/html')
  const attr = (selector: string, name: string) => page.querySelector(selector)?.getAttribute(name)
  const { title, description } = pageMeta(path)
  expect(page.title).toBe(title)
  expect(attr('meta[name="description"]', 'content')).toBe(description)
  expect(attr('link[rel="canonical"]', 'href')).toBe(SITE.url + path)
  expect(attr('meta[property="og:title"]', 'content')).toBe(title)
  expect(attr('meta[property="og:description"]', 'content')).toBe(description)
  expect(attr('meta[property="og:url"]', 'content')).toBe(SITE.url + path)
})

test('an unknown address is described as the home page', () => {
  expect(pageMeta('/nope')).toEqual(pageMeta('/'))
})

test('Google can verify who owns the site', () => {
  expect(read('index.html')).toContain('<meta name="google-site-verification" content="nunni6UDtrE0uAmJ1TwW8P6DNqKr6KAqc5z-Ucib054" />')
})

test('link previews use a 1200×630 image', () => {
  expect(read('index.html')).toContain(`property="og:image" content="${SITE.url}/og.png"`)
  const png = readFileSync('public/og.png')
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})

test('analytics never sees what follows the ? in an address', () => {
  expect(withoutQuery({ url: 'https://x.test/feedback?from=/learn/2' }).url).toBe('https://x.test/feedback')
})
