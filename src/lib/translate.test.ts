import { expect, test } from 'vitest'
import { toMorse, translate } from './translate'

test('messages become letters and spaces that have a code', () => {
  expect(translate('  Hello,\n  wörld! ')).toEqual({ text: 'HELLO, WORLD!', skipped: [] })
  expect(translate('I’m 42')).toEqual({ text: "I'M 42", skipped: [] })
})

test('characters without a code are left out and reported once', () => {
  expect(translate('hi 😀 #1 😀')).toEqual({ text: 'HI 1', skipped: ['😀', '#'] })
})

test('morse is written with spaces between letters and slashes between words', () => {
  expect(toMorse('HI 1')).toBe('.... .. / .----')
})
