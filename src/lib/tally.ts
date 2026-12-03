import type { Letter } from '../content/morse'

/** Right and wrong answers per letter. */
export type Tally = Partial<Record<Letter, { right: number; wrong: number }>>

export function mergeTallies(a: Tally, b: Tally): Tally {
  const out: Tally = {}
  for (const source of [a, b]) {
    for (const [letter, counts] of Object.entries(source) as [Letter, { right: number; wrong: number }][]) {
      const entry = (out[letter] ??= { right: 0, wrong: 0 })
      entry.right += counts.right
      entry.wrong += counts.wrong
    }
  }
  return out
}

export function tallyOne(letter: Letter, right: boolean): Tally {
  return { [letter]: { right: right ? 1 : 0, wrong: right ? 0 : 1 } }
}

/** Scores a copied group letter by letter. */
export function tallyCopy(sent: string, typed: string): Tally {
  return [...sent].map((c, i) => tallyOne(c as Letter, typed[i] === c)).reduce(mergeTallies, {})
}

export function score(tally: Tally) {
  const counts = Object.values(tally)
  const right = counts.reduce((n, c) => n + c.right, 0)
  const total = counts.reduce((n, c) => n + c.right + c.wrong, 0)
  // Rounded down, so 100% always means no mistakes.
  return { right, total, percent: total ? Math.floor((100 * right) / total) : 0 }
}

export function missedLetters(tally: Tally): Letter[] {
  return (Object.keys(tally) as Letter[]).filter((l) => tally[l]!.wrong > 0).sort()
}
