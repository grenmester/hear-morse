import { COURSE } from '../content/course'
import { storageKey } from '../content/site'
import { readJson, writeJson } from './storage'

const KEY = storageKey('progress')
const ids = new Set(COURSE.map((l) => l.id))

/** Ids of completed lessons. */
export function loadProgress(): number[] {
  const saved = readJson(KEY)
  return Array.isArray(saved) ? [...new Set(saved.filter((id) => ids.has(id)))] : []
}

/** Saves a lesson's state and returns the new list, which is right even if saving is blocked. */
export function setComplete(id: number, complete: boolean): number[] {
  const others = loadProgress().filter((done) => done !== id)
  const next = complete ? [...others, id] : others
  writeJson(KEY, next)
  return next
}

export function resetProgress(): void {
  writeJson(KEY, [])
}

/** The first ready lesson not yet completed; the last ready one once they're all done. */
export function nextLessonId(completed: number[]): number {
  const ready = COURSE.filter((l) => l.ready)
  return (ready.find((l) => !completed.includes(l.id)) ?? ready[ready.length - 1]).id
}
