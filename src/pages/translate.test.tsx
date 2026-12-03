import { fireEvent, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { heard } from '../test/fakeAudio'
import { pass, renderAt } from '../test/render'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const write = (value: string) => fireEvent.change(screen.getByLabelText('your message'), { target: { value } })
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('a message can be heard, seen as beads and read as dots and dashes', () => {
  renderAt('/translate')
  expect(screen.getByRole('button', { name: 'play' })).toBeDisabled()
  write('Mask 7')
  expect(screen.getByText('-- .- ... -.- / --...')).toBeInTheDocument()
  expect(document.querySelectorAll('.rhythm i')).toHaveLength(15)
  click('play')
  expect(heard()).toBe('MASK7')
})

test('beads light up in step while playing, and stop puts them all back', () => {
  renderAt('/translate')
  write('SOS')
  const lit = () => document.querySelectorAll('.rhythm .on').length
  expect(lit()).toBe(9)
  click('play')
  pass(200)
  expect(lit()).toBe(2)
  click('stop')
  expect(lit()).toBe(9)
  expect(screen.getByRole('button', { name: 'play' })).toBeInTheDocument()
})

test('changing the message stops the old one', () => {
  renderAt('/translate')
  write('SOS')
  click('play')
  write('SO')
  expect(screen.getByRole('button', { name: 'play' })).toBeEnabled()
})

test('characters without a code are mentioned', () => {
  renderAt('/translate')
  write('a#b')
  expect(screen.getByText('no morse code for: #')).toBeInTheDocument()
})

test('the dots and dashes can be copied', async () => {
  vi.useRealTimers()
  const writeText = vi.fn(async () => {})
  vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
  renderAt('/translate')
  write('hi')
  click('copy')
  expect(await screen.findByRole('button', { name: 'copied' })).toBeInTheDocument()
  expect(writeText).toHaveBeenCalledWith('.... ..')
})
