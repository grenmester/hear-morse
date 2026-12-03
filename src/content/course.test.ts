import { expect, test } from 'vitest'
import { COURSE, getLesson, HOOKS, lessonFromParam, lessonName, lettersUpTo } from './course'
import { LETTERS, MORSE, spoken, type Letter } from './morse'

test('the course teaches the alphabet first, then numbers and punctuation, each once', () => {
  const taught = COURSE.flatMap((l) => l.letters)
  expect(taught.slice(0, 26).sort()).toEqual(LETTERS)
  expect(taught.slice(26).join('')).toBe('1234567890.,?')
  expect(COURSE.slice(0, 25).every((l) => l.letters.every((c) => LETTERS.includes(c)))).toBe(true)
})

test('lessons have short names', () => {
  expect(lessonName(getLesson(1)!)).toBe('lesson 1: K and M')
  expect(lessonName(getLesson(26)!)).toBe('lesson 26: 1 and 2')
  expect(lessonName(getLesson(31)!)).toBe('lesson 31: punctuation')
})

test('every character has its own code', () => {
  expect(new Set(Object.values(MORSE)).size).toBe(39)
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
  for (const bad of ['32', '0', '1.0', 'x', undefined]) expect(lessonFromParam(bad)).toBeUndefined()
})
