import { getLesson } from '../content/course'
import { CHARACTERS, LETTERS, type Letter } from '../content/morse'
import { storageKey } from '../content/site'
import { loadProgress } from './progress'
import { readJson, writeJson } from './storage'

/** Which letters Listen and Test use: learned so far, all of them, or a custom pick. */
export type LetterSet = 'learned' | 'all' | 'custom'

export interface LetterChoice {
  set: LetterSet
  custom: Letter[]
}

/** One letter alone is nothing to tell apart. */
const MIN_LETTERS = 2

const KEY = storageKey('letters')

export function learnedLetters(): Letter[] {
  const learned = loadProgress().flatMap((id) => getLesson(id)!.letters)
  return CHARACTERS.filter((l) => learned.includes(l))
}

export const enough = (letters: Letter[]) => letters.length >= MIN_LETTERS

export function loadChoice(): LetterChoice {
  const saved = (readJson(KEY) ?? {}) as { set?: unknown; custom?: unknown }
  const { custom } = saved
  const picked = Array.isArray(custom) ? CHARACTERS.filter((l) => custom.includes(l)) : []
  if (saved.set === 'all' || saved.set === 'custom') return { set: saved.set, custom: picked }
  return { set: enough(learnedLetters()) ? 'learned' : 'all', custom: picked }
}

export function saveChoice(choice: LetterChoice): void {
  writeJson(KEY, choice)
}

/** The letters in play. Falls back to all of them when a set has too few. */
export function lettersFor({ set, custom }: LetterChoice): Letter[] {
  const letters = set === 'learned' ? learnedLetters() : set === 'custom' ? custom : LETTERS
  return enough(letters) ? letters : LETTERS
}
