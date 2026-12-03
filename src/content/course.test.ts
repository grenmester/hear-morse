import { expect, test } from 'vitest'
import { COURSE, getLesson, HOOKS, lessonFromParam, lettersUpTo } from './course'
import { MORSE, spoken, type Letter } from './morse'

test('the course teaches every letter exactly once', () => {
  const taught = COURSE.flatMap((l) => l.letters)
  expect([...taught].sort().join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
})

test('every letter has its own code', () => {
  expect(new Set(Object.values(MORSE)).size).toBe(26)
})

test('letters are spoken the way operators say them', () => {
  expect(spoken('A')).toBe('di-dah')
  expect(spoken('R')).toBe('di-dah-dit')
  expect(spoken('S')).toBe('di-di-dit')
})

test('every letter has a memory hook whose beats match its code', () => {
  for (const letter of Object.keys(MORSE) as Letter[]) {
    const beats = HOOKS[letter].map((b) => (b.long ? '-' : '.')).join('')
    expect(beats, letter).toBe(MORSE[letter])
  }
})

test('a lesson builds on the letters before it', () => {
  expect(lettersUpTo(getLesson(3)!)).toEqual(['K', 'M', 'R', 'S'] satisfies Letter[])
})

test('lessons open from their own address only', () => {
  expect(lessonFromParam('25')?.letters).toEqual(['X'])
  for (const bad of ['26', '0', '1.0', 'x', undefined]) expect(lessonFromParam(bad)).toBeUndefined()
})
