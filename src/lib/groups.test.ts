import { expect, test } from 'vitest'
import { COURSE, getLesson, lettersUpTo } from '../content/course'
import { pickGroups } from './groups'
import { seededRng } from './rng'

const groups = (id: number, count: number, seed = 1) => pickGroups(getLesson(id)!, count, seededRng(seed))

test.each(COURSE.filter((l) => l.ready).map((l) => l.id))('lesson %i only uses letters learned so far', (id) => {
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

test('real words come first once there are enough letters', () => {
  for (const g of groups(5, 5)) expect(g).toMatch(/[AU]/)
})

test('every group practices a new letter while there are enough of them', () => {
  for (const id of [2, 3, 4, 5]) for (const g of groups(id, 5)) expect(g).toContain(getLesson(id)!.letters[0])
})
