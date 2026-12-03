import type { Letter } from './morse'

/** Letters in the order they're taught (a common Koch order). */
const ORDER = [...'KMRSUAPTLOWINJEFYVGQZHBCDX'] as Letter[]

/** Lessons past this one are placeholders: give their letters hooks (and words), then raise it. */
const READY_LESSONS = 5

export interface Lesson {
  id: number
  /** The new letters. */
  letters: Letter[]
  ready: boolean
}

/** The first lesson teaches two letters, so there's something to tell apart; the rest add one. */
export const COURSE: Lesson[] = [ORDER.slice(0, 2), ...ORDER.slice(2).map((l) => [l])].map((letters, i) => ({
  id: i + 1,
  letters,
  ready: i < READY_LESSONS,
}))

interface Beat {
  text: string
  long: boolean
}

const beats = (hook: string): Beat[] => hook.split('-').map((b) => ({ text: b.toLowerCase(), long: b === b.toUpperCase() }))

/** A phrase with the letter's rhythm. Capitals are the long beats. */
export const HOOKS: Partial<Record<Letter, Beat[]>> = {
  K: beats('KAN-ga-ROO'),
  M: beats('MORE-MILK'),
  R: beats('ro-TA-tion'),
  S: beats('sip-sip-sip'),
  U: beats('un-der-NEATH'),
  A: beats('a-BOUT'),
}

/** Words for copying; a lesson uses the ones that fit the letters learned so far. */
export const WORDS = [
  'SUM', 'RUM', 'MUM', 'MUSK', 'RUSK', 'SUMS',
  'ARM', 'ARK', 'ASK', 'MARK', 'MASK', 'MARS', 'ARMS', 'ASKS', 'MAMA', 'AURA', 'KARMA', 'MARKS', 'MASKS',
]

export function getLesson(id: number): Lesson | undefined {
  return COURSE.find((l) => l.id === id)
}

/** e.g. "lesson 1: K and M". */
export function lessonName(lesson: Lesson): string {
  return `lesson ${lesson.id}: ${lesson.letters.join(' and ')}`
}

/** The lesson named in an address, if it's ready to take. */
export function lessonFromParam(param: string | undefined): Lesson | undefined {
  return COURSE.find((l) => l.ready && String(l.id) === param)
}

/** Every letter taught by the end of a lesson, oldest first. */
export function lettersUpTo(lesson: Lesson): Letter[] {
  return COURSE.slice(0, lesson.id).flatMap((l) => l.letters)
}

export function nextLesson(lesson: Lesson): Lesson | undefined {
  return COURSE.find((l) => l.ready && l.id === lesson.id + 1)
}

/** Where to go after a lesson: the next one, or home after the last. */
export function nextPath(lesson: Lesson): string {
  const next = nextLesson(lesson)
  return next ? `/learn/${next.id}` : '/'
}
