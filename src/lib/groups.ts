import { DIGITS, LETTERS, MARKS, type Letter } from '../content/morse'
import { WORDS } from '../content/words'
import { shuffle, type Rng } from './rng'

/** In mixed rounds, the share of groups that are numbers, and that are words with punctuation. */
const NUMBER_SHARE = 0.2
const MARK_SHARE = 0.15

/**
 * Short groups to copy by ear, spelled with `known` characters: words, numbers, and words with
 * punctuation, depending on what's in `fresh`. Every group has a fresh character in it. Real words
 * come first, then random letters when there aren't enough.
 */
export function pickGroups(known: Letter[], count: number, rng: Rng, fresh: Letter[] = known): string[] {
  const any = <T,>(items: readonly T[]) => items[Math.floor(rng() * items.length)]
  const random = (from: Letter[], min: number, max: number) =>
    Array.from({ length: min + Math.floor(rng() * (max - min + 1)) }, () => any(from))
  const within = (kind: Letter[], from: Letter[]) => from.filter((c) => kind.includes(c))
  const spelled = (letters: Letter[], mustHave: Letter[]) =>
    WORDS.filter((w) => [...w].every((c) => letters.some((l) => l === c)) && [...w].some((c) => mustHave.some((l) => l === c)))

  const letters = within(LETTERS, known)
  const digits = within(DIGITS, known)
  const freshLetters = within(LETTERS, fresh)
  const freshDigits = within(DIGITS, fresh)
  const freshMarks = within(MARKS, fresh)
  const words = shuffle(spelled(letters, freshLetters), rng)
  const markable = freshMarks.length ? spelled(letters, letters) : []

  /** Random characters, with a fresh one among them. */
  const scramble = (from: Letter[], mustHave: Letter[], min: number, max: number) => {
    const group = random(from, min, max)
    if (!group.some((c) => mustHave.includes(c))) group[Math.floor(rng() * group.length)] = any(mustHave)
    return group.join('')
  }
  const number = () => scramble(digits, freshDigits, 2, digits.length > 2 ? 4 : 3)
  const marked = () => any(markable) + any(freshMarks)
  const word = () => words.pop() ?? scramble(known, fresh, 2, 3)

  const next = () => {
    const roll = rng()
    if (freshDigits.length && digits.length > 1 && (!freshLetters.length || roll < NUMBER_SHARE)) {
      if (!markable.length || freshLetters.length) return number()
    }
    if (markable.length && (!freshLetters.length || roll > 1 - MARK_SHARE)) return marked()
    return word()
  }

  const groups: string[] = []
  while (groups.length < count) {
    const group = next()
    if (group !== groups[groups.length - 1]) groups.push(group)
  }
  return groups
}
