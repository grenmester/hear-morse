import { fireEvent, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { setComplete } from '../lib/progress'
import { renderAt } from '../test/render'

afterEach(() => vi.unstubAllGlobals())

const write = (text: string) => fireEvent.change(screen.getByLabelText('message'), { target: { value: text } })
const send = () => fireEvent.click(screen.getByRole('button', { name: 'send' }))

test('every page links to feedback, remembering where it came from', () => {
  renderAt('/learn/8')
  expect(screen.getByRole('link', { name: 'send feedback' })).toHaveAttribute('href', '/feedback?from=%2Flearn%2F8')
})

test('feedback can be sent anonymously, with the page it came from', async () => {
  setComplete(1, true)
  const fetch = vi.fn(async () => new Response('{"ok":true}', { status: 201 }))
  vi.stubGlobal('fetch', fetch)
  renderAt('/feedback?from=%2Flearn%2F8')
  expect(screen.getByRole('button', { name: 'send' })).toBeDisabled()
  fireEvent.click(screen.getByRole('radio', { name: 'bug' }))
  write('The drill froze')
  send()
  expect(await screen.findByText(/^thanks/)).toBeInTheDocument()
  const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit]
  expect(url).toBe('/api/feedback')
  const body = JSON.parse(init.body as string)
  expect(body).toMatchObject({ type: 'bug', message: 'The drill froze', email: '', website: '' })
  expect(body.context).toMatchObject({ page: '/learn/8', lessonsDone: 1 })
})

test('a failed send says so and keeps the message', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 502 })))
  renderAt('/feedback')
  write('hello')
  send()
  expect(await screen.findByText(/couldn't send/)).toBeInTheDocument()
  expect(screen.getByLabelText('message')).toHaveValue('hello')
})
