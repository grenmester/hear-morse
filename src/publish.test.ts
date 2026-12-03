import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { COURSE } from './content/course'
import { SITE } from './content/site'
import { withoutQuery } from './lib/analytics'

const read = (path: string) => readFileSync(path, 'utf8')

test('the sitemap lists every page people should find', () => {
  const listed = [...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  const pages = ['/', '/listen', '/send', '/test', '/translate', ...COURSE.map((l) => `/learn/${l.id}`)]
  expect(listed).toEqual(pages.map((p) => SITE.url + p))
})

test('link previews use a 1200×630 image', () => {
  expect(read('index.html')).toContain(`property="og:image" content="${SITE.url}/og.png"`)
  const png = readFileSync('public/og.png')
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})

test('analytics never sees what follows the ? in an address', () => {
  expect(withoutQuery({ url: 'https://x.test/feedback?from=/learn/2' }).url).toBe('https://x.test/feedback')
})
