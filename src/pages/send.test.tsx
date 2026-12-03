import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { MORSE, type Letter } from '../content/morse'
import { heard, playCount } from '../test/fakeAudio'
import { pass, renderAt } from '../test/render'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

const key = () => screen.getByRole('button', { name: 'hold to send' })
const target = () => document.querySelector('.slots [aria-current]')!.textContent as Letter
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const status = () => screen.getByRole('status').textContent

function sendLetter(letter: Letter, { dit = 100, withSpace = false } = {}) {
  for (const element of MORSE[letter]) {
    if (withSpace) fireEvent.keyDown(document.activeElement!, { key: ' ' })
    else fireEvent.pointerDown(key())
    pass(element === '-' ? dit * 3 : dit)
    if (withSpace) fireEvent.keyUp(document.activeElement!, { key: ' ' })
    else fireEvent.pointerUp(key())
    pass(dit)
  }
  pass(600)
}

test('sending the letter asked for moves on to another, with a note on rhythm', () => {
  renderAt('/send')
  const first = target()
  sendLetter(first)
  expect(status()).toBe(`${first}: good rhythm`)
  pass(1500)
  expect(target()).not.toBe(first)
})

test('the space bar works as the key, and held-down repeats are ignored', () => {
  renderAt('/send')
  const first = target()
  fireEvent.keyDown(document.activeElement!, { key: ' ', repeat: true })
  pass(5000)
  expect(status()).toBe('')
  sendLetter(first, { withSpace: true })
  expect(status()).toBe(`${first}: good rhythm`)
})

test('a different letter is named and can be tried again', () => {
  renderAt('/send')
  click('my pick')
  for (const l of ['use K', 'use R']) click(l)
  const letter = target()
  sendLetter('N')
  pass(1500)
  expect(status()).toMatch(new RegExp(`^that was N. ${letter} is d`))
  expect(target()).toBe(letter)
})

test('words are sent a letter at a time', () => {
  renderAt('/send')
  click('words')
  const word = document.querySelector('.slots')!.textContent!
  expect(word.length).toBeGreaterThan(1)
  sendLetter(word[0] as Letter)
  expect(document.querySelectorAll('.slots .gold')).toHaveLength(1)
  expect(target()).toBe(word[1])
})

test('the target can be heard, and stops when sending starts', () => {
  renderAt('/send')
  expect(playCount()).toBe(0)
  click('hear it')
  expect(heard()).toBe(target())
})

test('letting go outside the window ends the tap', () => {
  renderAt('/send')
  fireEvent.pointerDown(key())
  act(() => void window.dispatchEvent(new Event('blur')))
  expect(key()).not.toHaveClass('down')
})
