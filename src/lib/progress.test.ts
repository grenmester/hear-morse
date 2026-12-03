import { expect, test, vi } from 'vitest'
import { COURSE } from '../content/course'
import { loadProgress, nextLessonId, resetProgress, setComplete } from './progress'

test('lessons can be marked complete and unmarked', () => {
  setComplete(1, true)
  setComplete(1, true)
  setComplete(2, true)
  expect(loadProgress()).toEqual([1, 2])
  setComplete(1, false)
  expect(loadProgress()).toEqual([2])
  resetProgress()
  expect(loadProgress()).toEqual([])
})

test('damaged saved progress is ignored', () => {
  localStorage.setItem('hear-morse:progress', '[1, "x", 99, 1]')
  expect(loadProgress()).toEqual([1])
  localStorage.setItem('hear-morse:progress', '{oops')
  expect(loadProgress()).toEqual([])
})

test('the next lesson is the first unfinished one', () => {
  expect(nextLessonId([])).toBe(1)
  expect(nextLessonId([1, 3])).toBe(2)
  expect(nextLessonId(COURSE.map((l) => l.id))).toBe(25)
})

test('progress works with storage blocked', () => {
  const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  expect(loadProgress()).toEqual([])
  spy.mockRestore()
})
