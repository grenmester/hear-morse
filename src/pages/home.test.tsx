import { fireEvent, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { loadProgress, setComplete } from '../lib/progress'
import { heard } from '../test/fakeAudio'
import { renderAt } from '../test/render'

test('one tap from the home page plays the first letter', () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('link', { name: 'hear your first letter' }))
  expect(heard()).toBe('K')
})

test('people who cannot use sound can start by sight, silently', () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('button', { name: /learn by sight/ }))
  expect(screen.getByRole('heading', { level: 1, name: 'lesson 1: K and M' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'drill' }))
  expect(screen.getByRole('switch', { name: 'show it' })).toBeChecked()
  expect(heard()).toBe('')
})

test('returning learners continue where they left off', () => {
  setComplete(1, true)
  renderAt('/')
  expect(screen.getByRole('link', { name: 'continue: lesson 2' })).toHaveAttribute('href', '/learn/2')
})

test('every lesson can be opened', () => {
  renderAt('/')
  expect(within(screen.getByRole('navigation', { name: 'lessons' })).getAllByRole('link')).toHaveLength(31)
})

test('an address for a missing lesson goes home', () => {
  renderAt('/learn/32')
  expect(screen.getByRole('heading', { level: 1, name: 'learn morse code by ear' })).toBeInTheDocument()
})

test('progress can be reset, after a confirmation', () => {
  setComplete(1, true)
  renderAt('/')
  fireEvent.click(screen.getByRole('button', { name: 'reset progress' }))
  expect(loadProgress()).toEqual([1])
  fireEvent.click(screen.getByRole('button', { name: 'yes, reset' }))
  expect(loadProgress()).toEqual([])
  expect(screen.getByRole('link', { name: 'hear your first letter' })).toBeInTheDocument()
})

test('each page has its own title', () => {
  renderAt('/')
  expect(document.title).toBe('Learn Morse code by ear · hear-morse')
  fireEvent.click(screen.getByRole('link', { name: 'lesson 3: S' }))
  expect(document.title).toBe('Learn S in Morse code · hear-morse')
})

test.each(['/', '/learn/1'])('%s has a footer saying who made the site', (path) => {
  renderAt(path)
  const footer = screen.getByRole('contentinfo')
  expect(footer).toHaveTextContent('made by Jacky Lee')
  for (const name of ['GitHub', 'X (Twitter)', 'LinkedIn']) {
    expect(within(footer).getByRole('link', { name }).querySelector('svg')).toBeInTheDocument()
  }
})
