import { MARKS, type Letter } from './morse'

/** Letters in the order they're taught (a common Koch order). */
const ORDER = [...'KMRSUAPTLOWINJEFYVGQZHBCDX'] as Letter[]

export interface Lesson {
  id: number
  /** The new letters. */
  letters: Letter[]
}

/** Extras after the alphabet. */
const NUMBERS = ['12', '34', '56', '78', '90'].map((pair) => [...pair] as Letter[])

/** The first lesson teaches two letters, so there's something to tell apart; the rest add one. */
export const COURSE: Lesson[] = [ORDER.slice(0, 2), ...ORDER.slice(2).map((l) => [l]), ...NUMBERS, MARKS].map((letters, i) => ({
  id: i + 1,
  letters,
}))

interface Beat {
  text: string
  long: boolean
}

const beats = (hook: string): Beat[] => hook.split('-').map((b) => ({ text: b.toLowerCase(), long: b === b.toUpperCase() }))

/** A phrase with each letter's rhythm. Capitals are the long beats. */
export const HOOKS: Record<Letter, Beat[]> = {
  A: beats('a-BOUT'),
  B: beats('BEAU-ti-ful-ly'),
  C: beats('CAT-er-PIL-lar'),
  D: beats('DAN-ger-ous'),
  E: beats('eh'),
  F: beats('for-the-FER-ry'),
  G: beats('GOOD-GRA-vy'),
  H: beats('hip-pi-ty-hop'),
  I: beats('in-it'),
  J: beats('the-JAM-JAR-FELL'),
  K: beats('KAN-ga-ROO'),
  L: beats('li-BRAR-i-an'),
  M: beats('MORE-MILK'),
  N: beats('NOO-dle'),
  O: beats('OH-MY-GOSH'),
  P: beats("the-PIE'S-BURN-ing"),
  Q: beats('GOD-SAVE-the-QUEEN'),
  R: beats('ro-TA-tion'),
  S: beats('sip-sip-sip'),
  T: beats('TEA'),
  U: beats('un-der-NEATH'),
  V: beats('da-da-da-DUM'),
  W: beats('the-WHOLE-WORLD'),
  X: beats('X-marks-the-SPOT'),
  Y: beats('YEL-low-YO-YO'),
  Z: beats('ZINC-ZOO-keep-er'),
  '1': beats('just-ONE-MORE-LONG-NAP'),
  '2': beats('for-the-TWO-BLUE-SHOES'),
  '3': beats('there-are-the-THREE-BEARS'),
  '4': beats('to-the-count-of-FOUR'),
  '5': beats('pit-ter-pat-ter-pit'),
  '6': beats('SIX-lit-tle-kit-tens'),
  '7': beats("SNOW-WHITE-and-the-sev'n"),
  '8': beats('EIGHT-BIG-ARMS-on-it'),
  '9': beats('CATS-GET-NINE-LIVES-too'),
  '0': beats('NO-NO-NO-NO-NO'),
  '.': beats('the-END-the-END-the-END'),
  ',': beats('HOLD-ON-for-a-SHORT-PAUSE'),
  '?': beats('did-you-SAY-WHAT-to-me'),
}

export function getLesson(id: number): Lesson | undefined {
  return COURSE.find((l) => l.id === id)
}

/** What a lesson teaches, e.g. "K and M". */
export function lessonTopic(lesson: Lesson): string {
  return lesson.letters === MARKS ? 'punctuation' : lesson.letters.join(' and ')
}

/** e.g. "lesson 1: K and M". */
export function lessonName(lesson: Lesson): string {
  return `lesson ${lesson.id}: ${lessonTopic(lesson)}`
}

/** The lesson named in an address. */
export function lessonFromParam(param: string | undefined): Lesson | undefined {
  return COURSE.find((l) => String(l.id) === param)
}

/** Every letter taught by the end of a lesson, oldest first. */
export function lettersUpTo(lesson: Lesson): Letter[] {
  return COURSE.slice(0, lesson.id).flatMap((l) => l.letters)
}

export function nextLesson(lesson: Lesson): Lesson | undefined {
  return COURSE.find((l) => l.id === lesson.id + 1)
}

/** Where to go after a lesson: the next one, or home after the last. */
export function nextPath(lesson: Lesson): string {
  const next = nextLesson(lesson)
  return next ? `/learn/${next.id}` : '/'
}
