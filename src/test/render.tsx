import { act, fireEvent, render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import { AppRoutes } from '../App'
import { heard } from './fakeAudio'

export function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

/** Lets time pass (needs fake timers). */
export const pass = (ms: number) => act(() => void vi.advanceTimersByTime(ms))

/** Presses a key wherever focus is. */
export const press = (key: string) => void fireEvent.keyDown(document.activeElement ?? document.body, { key })

/** Types back whatever is playing, like a perfect listener. */
export function copyWhatYouHear() {
  for (const letter of heard()) press(letter.toLowerCase())
}
