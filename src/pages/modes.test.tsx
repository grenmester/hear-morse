import { fireEvent, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { setComplete } from '../lib/progress'
import { heard, playCount } from '../test/fakeAudio'
import { copyWhatYouHear, pass, press, renderAt } from '../test/render'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const click = (name: string | RegExp) => fireEvent.click(button(name))
const keys = () => within(screen.getByRole('group', { name: 'letters' })).getAllByRole('button').map((b) => b.textContent).join('')

test('the header links to each mode and marks the current one', () => {
  renderAt('/listen')
  const nav = screen.getByRole('navigation', { name: 'site' })
  expect(within(nav).getAllByRole('link').map((l) => l.textContent)).toEqual(['lessons', 'listen', 'send', 'test', 'translate'])
  expect(within(nav).getByRole('link', { name: 'listen' })).toHaveAttribute('aria-current', 'page')
})

test('listen plays letter after letter, counting the streak', () => {
  renderAt('/listen')
  for (let i = 0; i < 3; i++) {
    copyWhatYouHear()
    pass(1000)
  }
  expect(screen.getByText('3 of 3 right · streak 3 · best 3')).toBeInTheDocument()
  press(heard() === 'K' ? 'm' : 'k')
  expect(screen.getByRole('status')).toHaveTextContent(`that was ${heard()}. hear it again or type ${heard()}`)
  expect(screen.getByText('3 of 4 right · streak 0 · best 3')).toBeInTheDocument()
})

test('listen uses the letters learned so far, all of them, or your own pick', () => {
  setComplete(1, true)
  renderAt('/listen')
  expect(keys()).toBe('KM')
  click('all letters')
  expect(keys()).toHaveLength(26)
  click('my pick')
  expect(screen.getByText('pick at least two letters (using all for now)')).toBeInTheDocument()
  for (const l of 'EAT') click(`use ${l}`)
  expect(keys()).toBe('AET')
  expect('AET').toContain(heard())
})

test('the chosen letters are remembered', () => {
  const { unmount } = renderAt('/listen')
  click('my pick')
  for (const l of 'SO') click(`use ${l}`)
  unmount()
  renderAt('/listen')
  expect(keys()).toBe('OS')
})

test('newcomers are pointed to the lessons first', () => {
  const { unmount } = renderAt('/listen')
  expect(screen.getByRole('link', { name: 'start with lesson 1' })).toHaveAttribute('href', '/learn/1')
  unmount()
  setComplete(1, true)
  renderAt('/listen')
  expect(screen.queryByRole('link', { name: 'start with lesson 1' })).not.toBeInTheDocument()
})

test('opened from an address, listen waits for a tap and gives nothing away', () => {
  localStorage.setItem('hear-morse:settings', '{"showIt":true}')
  const activation = { hasBeenActive: false }
  vi.stubGlobal('navigator', { ...navigator, userActivation: activation })
  renderAt('/listen')
  expect(playCount()).toBe(0)
  expect(document.querySelectorAll('.rhythm .on')).toHaveLength(0)
  activation.hasBeenActive = true
  // The first key can't be an answer: nothing has played yet.
  press('k')
  expect(playCount()).toBe(1)
  expect(screen.getByText('0 of 0 right · streak 0 · best 0')).toBeInTheDocument()
  vi.unstubAllGlobals()
})

test('the test moves straight on after each word, then reports speed and accuracy', () => {
  renderAt('/test')
  expect(playCount()).toBe(0)
  click('10 words')
  click('start')
  let letters = 0
  for (let i = 1; i <= 10; i++) {
    expect(screen.getByText(`${i} of 10`)).toBeInTheDocument()
    letters += heard().length
    pass(6000)
    copyWhatYouHear()
  }
  expect(screen.getByRole('heading', { name: '100% right' })).toHaveFocus()
  // Ten words in a minute; a word counts as five letters.
  expect(screen.getByText(`${Math.round(letters / 5)} words per minute`)).toBeInTheDocument()
  click('new test')
  expect(button('start')).toBeInTheDocument()
})

test('wrong letters lower the accuracy, and do not stop the test', () => {
  renderAt('/test')
  click('10 words')
  press('Enter')
  for (const l of heard()) press(l === 'K' ? 'm' : 'k')
  expect(screen.getByText('2 of 10')).toBeInTheDocument()
  for (let i = 0; i < 9; i++) copyWhatYouHear()
  expect(screen.getByRole('heading', { name: /^\d\d% right$/ })).toBeInTheDocument()
})

test('a test can be stopped', () => {
  renderAt('/test')
  click('start')
  click('stop')
  expect(button('start')).toBeInTheDocument()
})

test('a test of two letters works', () => {
  setComplete(1, true)
  renderAt('/test')
  click('50 words')
  click('start')
  expect(heard()).toMatch(/^[KM]+$/)
})
