import { expect, test } from 'vitest'
import { COURSE, getLesson, lettersUpTo } from '../content/course'
import { answerDrill, createDrill, drillLeft, isDrillDone } from './drill'
import { seededRng } from './rng'

const SEEDS = [...Array(200)].map((_, i) => i + 1)
const start = (id: number, seed: number) => {
  const lesson = getLesson(id)!
  return createDrill(lesson.letters, lettersUpTo(lesson), seededRng(seed))
}
const queue = (id: number, seed: number) => start(id, seed).queue
const ready = COURSE.filter((l) => l.ready).map((l) => l.id)

test.each(ready)('lesson %i opens with its new letters and covers everything learned', (id) => {
  const lesson = getLesson(id)!
  for (const seed of SEEDS) {
    const q = queue(id, seed)
    expect(new Set(q.slice(0, lesson.letters.length))).toEqual(new Set(lesson.letters))
    expect(new Set(q)).toEqual(new Set(lettersUpTo(lesson)))
  }
})

test.each(ready.filter((id) => id > 1))('lesson %i never plays a letter twice in a row', (id) => {
  for (const seed of SEEDS) queue(id, seed).slice(1).forEach((l, i, rest) => expect(l, rest.join('')).not.toBe(queue(id, seed)[i]))
})

test('with only two letters, the next one cannot be guessed from the last', () => {
  let repeats = 0
  let total = 0
  for (const seed of SEEDS) {
    const q = queue(1, seed)
    q.slice(3).forEach((l, i) => (total++, (repeats += +(l === q[i + 2]))))
    expect(q.join('')).not.toMatch(/(.)\1{3}/)
  }
  expect(repeats / total).toBeGreaterThan(0.3)
  expect(repeats / total).toBeLessThan(0.6)
})

test('a new letter does not simply take every other turn', () => {
  const alternating = SEEDS.filter((seed) => queue(4, seed).every((l, i) => (l === 'U') === (i % 2 === 0)))
  expect(alternating.length).toBeLessThan(10)
})

test('a new letter comes up more than any other', () => {
  const all = SEEDS.flatMap((seed) => queue(5, seed))
  const share = (l: string) => all.filter((x) => x === l).length / all.length
  for (const l of 'KMRSU') expect(share('A')).toBeGreaterThan(share(l) * 1.5)
})

test('a right answer moves on, in either case', () => {
  const d = start(2, 1)
  const next = answerDrill(d, d.queue[0].toLowerCase())
  expect(next.index).toBe(1)
  expect(next.tally[d.queue[0]]).toEqual({ right: 1, wrong: 0 })
})

test('a miss stays until corrected, counts once, and comes back soon', () => {
  let d = start(2, 1)
  const letter = d.queue[0]
  const left = drillLeft(d)
  d = answerDrill(d, 'X')
  d = answerDrill(d, 'X')
  expect(d.missed).toBe(true)
  expect(d.index).toBe(0)
  expect(drillLeft(d)).toBe(left + 1)
  d = answerDrill(d, letter)
  expect(d.missed).toBe(false)
  expect(d.tally[letter]).toEqual({ right: 0, wrong: 1 })
  expect(d.queue.slice(1, 6)).toContain(letter)
})

test.each(ready)('lesson %i: a drill of constant misses still ends, with no back-to-back repeats added', (id) => {
  let d = start(id, 7)
  const length = d.queue.length
  while (!isDrillDone(d)) {
    d = answerDrill(d, '?')
    d = answerDrill(d, d.queue[d.index])
  }
  expect(d.queue.length).toBeGreaterThan(length)
  expect(d.queue.length).toBeLessThanOrEqual(length + 8)
  if (id > 1) d.queue.slice(1).forEach((l, i) => expect(l).not.toBe(d.queue[i]))
})
