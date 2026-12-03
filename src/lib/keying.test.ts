import { expect, test } from 'vitest'
import type { Letter } from '../content/morse'
import { judge, START_DIT, type Press } from './keying'

/** Presses of the given lengths, `gap` apart (all in ms). */
function tap(lengths: number[], gap: number): Press[] {
  let t = 1000
  return lengths.map((length) => {
    const press = { start: t, end: t + length }
    t += length + gap
    return press
  })
}
const send = (letter: Letter, lengths: number[], gap: number, dit = START_DIT) => judge(letter, tap(lengths, gap), dit)

test.each([60, 150, 400])('a steady K is right at any speed (%i ms dits)', (dit) => {
  expect(send('K', [3 * dit, dit, 3 * dit], dit)).toMatchObject({ right: true, tip: 'good rhythm' })
})

test('a short dah is pointed out, by position', () => {
  expect(send('K', [300, 100, 200], 100)).toMatchObject({ right: true, tip: 'your last dah was a little short' })
  expect(send('A', [100, 190], 100)).toMatchObject({ right: true, tip: 'your dah was a little short' })
  expect(send('O', [300, 180, 300], 100)).toMatchObject({ right: true, tip: 'your second dah was a little short' })
})

test('a long dah or dit is pointed out too', () => {
  expect(send('N', [500, 100], 100).tip).toBe('your dah was a little long')
  expect(send('S', [100, 170, 100], 100).tip).toBe('your second dit was a little long')
})

test('dahs that are all short still count, with one tip for all of them', () => {
  expect(send('K', [170, 100, 165], 100)).toMatchObject({ right: true, tip: 'hold your dahs longer, about three dits each' })
})

test('wide gaps inside a letter are pointed out', () => {
  expect(send('K', [300, 100, 300], 320).tip).toBe('tap a little closer together')
})

test('a different letter is named, with the sound to aim for', () => {
  expect(send('K', [300, 100], 100)).toMatchObject({ right: false, tip: 'that was N. K is dah-di-dah' })
  expect(send('A', [100, 100, 100, 100, 300, 100], 100)).toMatchObject({ right: false, tip: "that wasn't a letter. A is di-dah" })
})

test('letters with only one kind of tap are told apart by the sender’s own speed', () => {
  expect(send('S', [100, 100, 100], 100).right).toBe(true)
  expect(send('S', [360, 360, 360], 100)).toMatchObject({ right: false, tip: 'that was O. S is di-di-dit' })
  expect(send('S', [300, 300, 300], 300, 300).right).toBe(true)
})

test('the speed estimate follows the sender, and ignores wrong letters', () => {
  let dit = START_DIT
  for (let i = 0; i < 8; i++) dit = send('K', [900, 300, 900], 300, dit).dit
  expect(dit).toBeGreaterThan(270)
  expect(send('K', [100, 100], 100, dit).dit).toBe(dit)
})

test('the verdict carries what was sent and its own dit length, for drawing it to scale', () => {
  expect(send('K', [900, 300, 900], 300)).toMatchObject({ code: '-.-', unit: 300 })
  expect(send('K', [600, 200], 200)).toMatchObject({ right: false, code: '-.', unit: 200 })
})
