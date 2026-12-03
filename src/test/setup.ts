import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'
import { installFakeAudio } from './fakeAudio'

// jsdom has no modal dialogs.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}

beforeEach(installFakeAudio)

afterEach(() => {
  cleanup()
  localStorage.clear()
})
