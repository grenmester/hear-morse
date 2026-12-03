import { expect, test } from 'vitest'
import { COURSE, getLesson, lettersUpTo } from '../content/course'
import { WORDS } from '../content/words'
import { pickGroups } from './groups'
import { seededRng } from './rng'

const groups = (id: number, count: number, seed = 1) => {
  const lesson = getLesson(id)!
  return pickGroups(lettersUpTo(lesson), count, seededRng(seed), lesson.letters)
}

test.each(COURSE.map((l) => l.id))('lesson %i only uses letters learned so far', (id) => {
  const known = new Set<string>(lettersUpTo(getLesson(id)!))
  for (let seed = 1; seed < 50; seed++) {
    for (const g of groups(id, 10, seed)) {
      expect(g.length).toBeGreaterThanOrEqual(2)
      for (const c of g) expect(known.has(c), g).toBe(true)
    }
  }
})

test('the same group never plays twice in a row', () => {
  for (let seed = 1; seed < 50; seed++) groups(1, 10, seed).forEach((g, i, all) => expect(g).not.toBe(all[i - 1]))
})

test.each(COURSE.slice(4).map((l) => l.id))('lesson %i has enough real words for a whole practice round', (id) => {
  const round = groups(id, 10)
  expect(new Set(round).size).toBe(10)
  for (const g of round) expect(WORDS).toContain(g)
})

test('every group practices a new letter while there are enough of them', () => {
  for (const id of COURSE.slice(1).map((l) => l.id)) for (const g of groups(id, 5)) expect(g).toContain(getLesson(id)!.letters[0])
})
