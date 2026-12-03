import { fireEvent, screen } from '@testing-library/react'
import axe from 'axe-core'
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { renderAt } from './test/render'

// axe probes for a canvas, which jsdom doesn't have.
HTMLCanvasElement.prototype.getContext = () => null

// jsdom can't measure colors, so contrast is checked from the stylesheet below.
const problems = async (container: HTMLElement) => {
  const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } }, resultTypes: ['violations'] })
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

test.each(['/', '/listen', '/send', '/test', '/translate', '/feedback', '/learn/31'])('%s has no detectable accessibility problems', async (path) => {
  expect(await problems(renderAt(path).container)).toEqual([])
})

test('picking letters has none either', async () => {
  const { container } = renderAt('/listen')
  fireEvent.click(screen.getByRole('button', { name: 'my pick' }))
  expect(await problems(container)).toEqual([])
})

test.each(['meet', 'drill', 'copy', 'practice'])('the %s part of a lesson has none either, with its panels open', async (part) => {
  const { container } = renderAt('/learn/1')
  for (const name of [part, 'all lessons', 'speed']) fireEvent.click(screen.getByRole('button', { name }))
  expect(await problems(container)).toEqual([])
})

test('a skip link jumps to the main content', () => {
  renderAt('/learn/1')
  expect(screen.getByRole('link', { name: 'skip to content' })).toHaveAttribute('href', '#main')
  expect(document.getElementById('main')?.tagName).toBe('MAIN')
})

const css = readFileSync('src/styles.css', 'utf8')
const color = (name: string) => css.match(new RegExp(`--${name}: (#[0-9a-f]{6})`))![1]
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(color(a)), luminance(color(b))].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

test.each([
  ['ink', 'bg'], ['ink', 'bead'], ['ink', 'gold'], ['ink', 'dim'], ['bead', 'ink'],
])('%s text on %s meets WCAG AA', (text, background) => {
  expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5)
})

test.each(['dit', 'dah'])('%s beads stand out from the page', (bead) => {
  expect(contrast(bead, 'bg')).toBeGreaterThanOrEqual(3)
})
