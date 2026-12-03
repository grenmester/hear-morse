import { expect, test } from 'vitest'
import { mergeTallies, missedLetters, score, tallyCopy } from './tally'

test('copying is scored letter by letter', () => {
  expect(tallyCopy('MASK', 'MARK')).toEqual({ M: { right: 1, wrong: 0 }, A: { right: 1, wrong: 0 }, S: { right: 0, wrong: 1 }, K: { right: 1, wrong: 0 } })
})

test('tallies add up', () => {
  const total = mergeTallies(tallyCopy('KM', 'KK'), tallyCopy('KK', 'KM'))
  expect(total).toEqual({ K: { right: 2, wrong: 1 }, M: { right: 0, wrong: 1 } })
  expect(score(total)).toEqual({ right: 2, total: 4, percent: 50 })
  expect(missedLetters(total)).toEqual(['K', 'M'])
})

test('a near miss never rounds up to a perfect score', () => {
  expect(score({ K: { right: 299, wrong: 1 } }).percent).toBe(99)
})
