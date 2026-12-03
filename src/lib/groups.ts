import { lettersUpTo, type Lesson } from '../content/course'
import { WORDS } from '../content/words'
import { shuffle, type Rng } from './rng'

/**
 * Short groups to copy by ear. Each has a new letter in it. Real words come first, then random
 * groups when the letters learned so far don't spell enough of them.
 */
export function pickGroups(lesson: Lesson, count: number, rng: Rng): string[] {
  const known = lettersUpTo(lesson)
  const isNew = (c: string) => lesson.letters.some((l) => l === c)
  const words = WORDS.filter((w) => [...w].every((c) => known.some((l) => l === c)) && [...w].some(isNew))
  const groups = shuffle(words, rng).slice(0, count)
  const any = <T,>(items: readonly T[]) => items[Math.floor(rng() * items.length)]
  while (groups.length < count) {
    const letters = Array.from({ length: groups.length < count / 2 ? 2 : 3 }, () => any(known))
    if (!letters.some(isNew)) letters[Math.floor(rng() * letters.length)] = any(lesson.letters)
    const group = letters.join('')
    if (group !== groups[groups.length - 1]) groups.push(group)
  }
  return groups
}
