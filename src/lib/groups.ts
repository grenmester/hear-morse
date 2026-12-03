import type { Letter } from '../content/morse'
import { WORDS } from '../content/words'
import { shuffle, type Rng } from './rng'

/**
 * Short groups to copy by ear, spelled with `known` letters. Real words come first, then random
 * groups when there aren't enough. With `fresh` letters, every group has one of them in it.
 */
export function pickGroups(known: Letter[], count: number, rng: Rng, fresh: Letter[] = known): string[] {
  const usable = new Set<string>(known)
  const wanted = new Set<string>(fresh)
  const words = WORDS.filter((w) => [...w].every((c) => usable.has(c)) && [...w].some((c) => wanted.has(c)))
  const groups = shuffle(words, rng).slice(0, count)
  const any = <T,>(items: readonly T[]) => items[Math.floor(rng() * items.length)]
  while (groups.length < count) {
    const letters = Array.from({ length: groups.length < count / 2 ? 2 : 3 }, () => any(known))
    if (!letters.some((l) => wanted.has(l))) letters[Math.floor(rng() * letters.length)] = any(fresh)
    const group = letters.join('')
    if (group !== groups[groups.length - 1]) groups.push(group)
  }
  return groups
}
