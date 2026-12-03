import { expect, test } from 'vitest'
import { schedule } from './timing'

const ms = (text: string, wpm: number, spacing: number) =>
  schedule(text, wpm, spacing).map((m) => [Math.round(m.start * 1000), Math.round(m.end * 1000)])

test('a dit is 1200/wpm ms, a dah is three, with one between', () => {
  expect(ms('K', 20, 20)).toEqual([
    [0, 180],
    [240, 300],
    [360, 540],
  ])
})

test('letters are three dits apart at full speed', () => {
  const marks = ms('EE', 20, 20)
  expect(marks[1][0] - marks[0][1]).toBe(180)
})

test('slower spacing stretches the gap between letters but not the letters', () => {
  const marks = ms('KK', 20, 8)
  expect(marks.slice(0, 3)).toEqual(ms('K', 20, 20))
  // ARRL Farnsworth formula: (60*20 - 37.2*8) / (20*8) * 3/19 seconds
  expect(marks[3][0] - marks[2][1]).toBe(891)
})

test('spacing faster than the letters never squeezes the gap', () => {
  expect(ms('EE', 15, 25)).toEqual(ms('EE', 15, 15))
})

test('words are seven dits apart, and that gap stretches too', () => {
  const at = (text: string, spacing: number) => ms(text, 20, spacing)
  expect(at('E E', 20)[1][0] - at('E E', 20)[0][1]).toBe(420)
  // 7/19 of the extra time, where letters get 3/19
  expect(at('E E', 8)[1][0] - at('E E', 8)[0][1]).toBe(2078)
})
