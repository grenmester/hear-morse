import { expect, test } from 'vitest'
import { COURSE, getLesson, lettersUpTo } from '../content/course'
import type { Letter } from '../content/morse'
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

test.each(COURSE.slice(4, 25).map((l) => l.id))('lesson %i has enough real words for a whole practice round', (id) => {
  const round = groups(id, 10)
  expect(new Set(round).size).toBe(10)
  for (const g of round) expect(WORDS).toContain(g)
})

test('every group practices a new letter while there are enough of them', () => {
  for (const id of COURSE.slice(1, 25).map((l) => l.id)) for (const g of groups(id, 5)) expect(g).toContain(getLesson(id)!.letters[0])
})

test('number lessons copy numbers', () => {
  for (const id of [26, 30]) for (const g of groups(id, 10)) expect(g).toMatch(/^\d{2,4}$/)
})

test('the punctuation lesson copies words with a mark after them', () => {
  for (const g of groups(31, 10)) expect(g).toMatch(/^[A-Z]{2,5}[.,?]$/)
})

test('once everything is learned, rounds mix words, numbers and punctuation', () => {
  const mixed = pickGroups(lettersUpTo(getLesson(31)!), 50, seededRng(1))
  for (const kind of [/^[A-Z]+$/, /^\d+$/, /^[A-Z]+[.,?]$/]) expect(mixed.filter((g) => kind.test(g)).length).toBeGreaterThan(2)
})

test.each(['A1', '.?', '1?', 'K7.'])('odd picks like %s still make groups', (picked) => {
  const known = [...picked] as Letter[]
  for (let seed = 1; seed < 20; seed++) {
    for (const g of pickGroups(known, 20, seededRng(seed))) for (const c of g) expect(picked).toContain(c)
  }
})
