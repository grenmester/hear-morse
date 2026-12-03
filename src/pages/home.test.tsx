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

test('lessons that are not ready are listed but cannot be opened', () => {
  renderAt('/')
  expect(screen.getByRole('link', { name: 'lesson 5: A' })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /lesson 6/ })).not.toBeInTheDocument()
  expect(screen.getByText('lesson 6: P, coming soon')).toBeInTheDocument()
})

test('an address for a missing lesson goes home', () => {
  renderAt('/learn/6')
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
  expect(document.title).toBe('hear-morse · learn morse code by ear')
  fireEvent.click(screen.getByRole('link', { name: 'lesson 3: S' }))
  expect(document.title).toBe('lesson 3: S · hear-morse')
})

test.each(['/', '/learn/1'])('%s has a footer saying who made the site', (path) => {
  renderAt(path)
  const footer = screen.getByRole('contentinfo')
  expect(footer).toHaveTextContent('made by Jacky Lee')
  for (const name of ['GitHub', 'X (Twitter)', 'LinkedIn']) {
    expect(within(footer).getByRole('link', { name }).querySelector('svg')).toBeInTheDocument()
  }
})
