import { fireEvent, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { loadProgress, setComplete } from '../lib/progress'
import { heard, playCount } from '../test/fakeAudio'
import { copyWhatYouHear, pass, press, renderAt } from '../test/render'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const click = (name: string | RegExp) => fireEvent.click(button(name))
const wrongFor = (letter: string) => (letter === 'K' ? 'm' : 'k')

/** Answers everything correctly until the results appear. */
function finish() {
  for (let i = 0; i < 40 && !screen.queryByText(/% right/); i++) {
    copyWhatYouHear()
    pass(3000)
  }
}

test('a lesson opens by playing its new letter', () => {
  renderAt('/learn/2')
  expect(heard()).toBe('R')
  expect(screen.getByRole('heading', { level: 1, name: 'lesson 2: R' })).toBeInTheDocument()
  expect(screen.getByText('di-dah-dit')).toBeInTheDocument()
})

test('the sound waits for a tap when the browser would block it', () => {
  vi.stubGlobal('navigator', { ...navigator, userActivation: { hasBeenActive: false } })
  renderAt('/learn/2')
  expect(playCount()).toBe(0)
  vi.unstubAllGlobals()
})

test('each letter being met can be heard again', () => {
  renderAt('/learn/1')
  click('play M')
  expect(heard()).toBe('M')
})

test('every part of a lesson can be opened at any time', () => {
  renderAt('/learn/2')
  for (const part of ['practice', 'copy', 'drill', 'meet']) {
    click(part)
    expect(button(part)).toHaveAttribute('aria-current', 'step')
  }
})

test('the drill plays a letter without showing it, and replays it with space', () => {
  renderAt('/learn/2')
  click('drill')
  expect(heard()).toBe('R')
  expect(document.querySelector('.prompt .bead')!.textContent).toBe('')
  const before = playCount()
  press(' ')
  expect(playCount()).toBe(before + 1)
  expect(heard()).toBe('R')
})

test('letters can be answered by tapping', () => {
  renderAt('/learn/2')
  click('drill')
  click('R')
  pass(1000)
  expect(screen.getByText('11 left')).toBeInTheDocument()
})

test('a missed letter is named, and waits for a replay or the right answer', () => {
  renderAt('/learn/2')
  click('drill')
  press('k')
  expect(screen.getByRole('status')).toHaveTextContent('that was R. hear it again or type R')
  const before = playCount()
  pass(5000)
  expect(playCount()).toBe(before)
  click('hear it again')
  expect(playCount()).toBe(before + 1)
  press('r')
  pass(1000)
  expect(screen.getByRole('status').textContent).toBe('')
  expect(screen.getByText('12 left')).toBeInTheDocument()
})

test('finishing the drill shows a score and leads to copying', () => {
  renderAt('/learn/2')
  click('drill')
  finish()
  expect(screen.getByRole('heading', { name: '100% right' })).toHaveFocus()
  expect(loadProgress()).toEqual([])
  press('Enter')
  expect(button('copy')).toHaveAttribute('aria-current', 'step')
})

test('finishing copy completes the lesson, whatever the score', () => {
  renderAt('/learn/2')
  click('copy')
  for (let i = 0; i < 40 && !screen.queryByText(/% right/); i++) {
    for (const letter of heard()) press(wrongFor(letter))
    pass(3000)
    if (screen.queryByRole('button', { name: 'continue' })) press('Enter')
    pass(100)
  }
  expect(loadProgress()).toEqual([2])
  expect(screen.getByText('worth a practice round before moving on')).toBeInTheDocument()
  expect(screen.getByRole('list', { name: 'worth another listen' })).toHaveTextContent('R')
  press('Enter')
  expect(button('practice')).toHaveAttribute('aria-current', 'step')
})

test('a good copy leads to the next lesson', () => {
  renderAt('/learn/2')
  click('copy')
  finish()
  fireEvent.click(screen.getByRole('link', { name: 'next lesson: S' }))
  expect(screen.getByRole('heading', { level: 1, name: 'lesson 3: S' })).toBeInTheDocument()
  expect(heard()).toBe('S')
})

test('backspace and the delete button fix a letter before the group is full', () => {
  renderAt('/learn/2')
  click('copy')
  const group = heard()
  press(wrongFor(group[0]))
  press('Backspace')
  press(wrongFor(group[0]))
  click('delete')
  copyWhatYouHear()
  expect(screen.getByRole('status')).toHaveTextContent('right')
})

test('practice carries on after mistakes and scores the whole round', () => {
  renderAt('/learn/2')
  click('practice')
  for (const letter of heard()) press(wrongFor(letter))
  pass(3000)
  expect(screen.getByText('2 of 10')).toBeInTheDocument()
  finish()
  expect(screen.getByRole('heading', { name: /^\d\d% right$/ })).toBeInTheDocument()
  expect(loadProgress()).toEqual([])
  click('practice again')
  expect(screen.getByText('1 of 10')).toBeInTheDocument()
})

test('a lesson can be marked complete by hand, from any part, and undone', () => {
  renderAt('/learn/2')
  click('drill')
  click('mark complete')
  expect(loadProgress()).toEqual([2])
  click('mark not complete')
  expect(loadProgress()).toEqual([])
})

test('the lessons sidebar jumps to another lesson and shows what is done', () => {
  setComplete(1, true)
  renderAt('/learn/2')
  click('all lessons')
  const list = screen.getByRole('dialog', { name: 'all lessons' })
  expect(within(list).getByRole('link', { name: 'lesson 1: K and M, completed' })).toBeInTheDocument()
  fireEvent.click(within(list).getByRole('link', { name: 'lesson 4: U' }))
  expect(screen.getByRole('heading', { level: 1, name: 'lesson 4: U' })).toBeInTheDocument()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('leaving a lesson part stops its timers and answers', () => {
  renderAt('/learn/2')
  click('drill')
  press('r')
  click('meet')
  const before = playCount()
  pass(5000)
  expect(playCount()).toBe(before)
})

test('show it reveals the rhythm as it plays, and only then', () => {
  renderAt('/learn/2')
  click('drill')
  const beads = () => document.querySelectorAll('.rhythm .on').length
  pass(2000)
  expect(beads()).toBe(0)
  fireEvent.click(screen.getByRole('switch', { name: 'show it' }))
  expect(beads()).toBeLessThan(3)
  pass(2000)
  expect(beads()).toBe(3)
})

test('sound and show it are never both off', () => {
  renderAt('/learn/2')
  const sound = () => screen.getByRole('switch', { name: 'sound' })
  const show = () => screen.getByRole('switch', { name: 'show it' })
  click('drill')
  fireEvent.click(sound())
  expect(sound()).not.toBeChecked()
  expect(show()).toBeChecked()
  expect(heard()).toBe('')
  fireEvent.click(show())
  expect(sound()).toBeChecked()
  expect(show()).not.toBeChecked()
})

test('letter speed and spacing are remembered', () => {
  const { unmount } = renderAt('/learn/2')
  click('speed')
  fireEvent.change(screen.getByLabelText('letter speed'), { target: { value: '15' } })
  fireEvent.change(screen.getByLabelText('space between letters'), { target: { value: '12' } })
  unmount()
  renderAt('/learn/3')
  click('speed')
  expect(screen.getByLabelText('letter speed')).toHaveValue('15')
  expect(screen.getByLabelText('space between letters')).toHaveValue('12')
})

test('a mistake in copy waits: hear it again, or continue', () => {
  renderAt('/learn/2')
  click('copy')
  const old = heard()
  for (const letter of old) press(wrongFor(letter))
  const before = playCount()
  pass(5000)
  expect(playCount()).toBe(before)
  fireEvent.click(within(screen.getByRole('group', { name: 'what next' })).getByRole('button', { name: 'hear it again' }))
  expect(playCount()).toBe(before + 1)
  expect(heard()).toBe(old)
  click('continue')
  expect(screen.getByText('2 of 5')).toBeInTheDocument()
  expect(heard()).not.toBe(old)
})

test('letter keys stay in place after a mistake, so a double-click on continue cannot hit one', () => {
  renderAt('/learn/2')
  click('copy')
  const key = button('K')
  for (const letter of heard()) press(wrongFor(letter))
  expect(button('K')).toBe(key)
  expect(key).toBeDisabled()
  click('continue')
  expect(button('K')).toBe(key)
  expect(key).toBeEnabled()
})

test('the replay button shows whether something is playing', () => {
  renderAt('/learn/2')
  click('drill')
  const icon = () => document.querySelector('.prompt svg')!.getAttribute('data-icon')
  expect(icon()).toBe('play')
  pass(3000)
  expect(icon()).toBe('replay')
  click('hear it again')
  expect(icon()).toBe('play')
})

test('typing in the lessons sidebar does not answer the drill', () => {
  renderAt('/learn/2')
  click('drill')
  click('all lessons')
  fireEvent.keyDown(screen.getByRole('button', { name: 'close' }), { key: 'k' })
  expect(screen.getByRole('status').textContent).toBe('')
  click('close')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('the speed panel closes with Escape or a click elsewhere', () => {
  renderAt('/learn/2')
  click('speed')
  press('Escape')
  expect(screen.queryByLabelText('letter speed')).not.toBeInTheDocument()
  click('speed')
  fireEvent.pointerDown(screen.getByLabelText('letter speed'))
  expect(screen.getByLabelText('letter speed')).toBeInTheDocument()
  fireEvent.pointerDown(document.body)
  expect(screen.queryByLabelText('letter speed')).not.toBeInTheDocument()
})

test('once there are many letters, they are laid out like a keyboard', () => {
  const letters = () => within(screen.getByRole('group', { name: 'letters' })).getAllByRole('button').map((b) => b.textContent).join('')
  const { unmount } = renderAt('/learn/5')
  click('drill')
  expect(letters()).toBe('KMRSUA')
  unmount()
  renderAt('/learn/25')
  click('drill')
  expect(letters()).toBe('QWERTYUIOPASDFGHJKLZXCVBNM')
})

test('numbers and punctuation can be typed and tapped', () => {
  renderAt('/learn/31')
  click('drill')
  const names: Record<string, string> = { '.': 'period', ',': 'comma', '?': 'question mark' }
  const first = heard()
  press(first)
  pass(1000)
  click(names[heard()])
  pass(1000)
  expect(screen.getByText('22 left')).toBeInTheDocument()
  press('k')
  expect(screen.getByRole('status')).toHaveTextContent(`that was ${names[heard()] ?? heard()}`)
})

test('a missed group is quoted, so its own punctuation stays clear', () => {
  renderAt('/learn/31')
  click('copy')
  const group = heard()
  for (const c of group) press(c === 'K' ? 'm' : 'k')
  expect(screen.getByRole('status').textContent).toMatch(new RegExp(`^it was “${group.replace(/[.?]/, '\\$&')}”, not “[KM]+”$`))
})
