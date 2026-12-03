import type { Letter } from '../content/morse'
import { shuffle, type Rng } from './rng'

/** An endless deck of letters: misses come back soon, right answers go toward the back. */
export interface Deck {
  /** Each letter once; the first is playing now. */
  queue: Letter[]
  /** Goes up whenever the deck moves on, even to the same letter. */
  turn: number
  /** Set after a wrong answer, until the right letter is given. */
  missed: boolean
  stats: { answered: number; right: number; streak: number; best: number }
  rng: Rng
}

const MISS_GAP = 3

export function createDeck(letters: readonly Letter[], rng: Rng): Deck {
  return { queue: shuffle(letters, rng), turn: 0, missed: false, stats: { answered: 0, right: 0, streak: 0, best: 0 }, rng }
}

export function currentCard(deck: Deck): Letter {
  return deck.queue[0]
}

function advance(deck: Deck, right: boolean): Deck {
  const [card, ...rest] = deck.queue
  const backHalf = Math.ceil(rest.length / 2)
  let at = right ? backHalf + Math.floor(deck.rng() * (rest.length - backHalf + 1)) : Math.min(MISS_GAP, rest.length)
  // Two letters taking turns would give every answer away.
  if (rest.length === 1) at = deck.rng() < 0.5 ? 0 : 1
  return { ...deck, queue: [...rest.slice(0, at), card, ...rest.slice(at)], turn: deck.turn + 1, missed: false }
}

/** A right answer moves on. A wrong one counts once and waits for the right letter. */
export function answerCard(deck: Deck, input: string): Deck {
  const right = input.toUpperCase() === currentCard(deck)
  if (deck.missed) return right ? advance(deck, false) : deck
  const { answered, right: total, best } = deck.stats
  const streak = right ? deck.stats.streak + 1 : 0
  const stats = { answered: answered + 1, right: total + (right ? 1 : 0), streak, best: Math.max(best, streak) }
  return right ? advance({ ...deck, stats }, true) : { ...deck, stats, missed: true }
}
