import type { Letter } from '../content/morse'
import type { Rng } from './rng'
import { mergeTallies, tallyOne, type Tally } from './tally'

export interface DrillState {
  queue: Letter[]
  index: number
  tally: Tally
  /** The current letter was missed and still needs the right answer. */
  missed: boolean
  /** Prompts added by missed letters coming back. */
  requeued: number
}

const MIN_LENGTH = 12
const MAX_LENGTH = 24
/** Chance that a prompt is a new letter, when the last one wasn't. */
const FRESH_CHANCE = 0.45
const REQUEUE_GAP = 3
const MAX_REQUEUES = 8

/**
 * Builds a drill: the new letters first, then a mix of everything in `pool`, leaning on the new
 * ones. Every letter comes up, until there are too many to fit in a short drill. No letter plays twice in a row, except in a two-letter drill, where that rule would give
 * every answer away.
 */
export function createDrill(fresh: Letter[], pool: Letter[], rng: Rng): DrillState {
  const queue = [...fresh]
  const wanted = Math.ceil(pool.length * 1.5)
  const length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, wanted))
  while (queue.length < length) {
    const unseen = pool.filter((l) => !queue.includes(l))
    const options = pool.filter((l) => !tooSoon(queue, l, pool.length))
    const freshOptions = options.filter((l) => fresh.includes(l))
    const oldOptions = options.filter((l) => !fresh.includes(l))
    if (wanted <= MAX_LENGTH && unseen.length >= length - queue.length) queue.push(pick(unseen, rng))
    else if (!oldOptions.length || (freshOptions.length && rng() < FRESH_CHANCE)) queue.push(pick(freshOptions, rng))
    else queue.push(pick(preferUnseen(oldOptions, queue), rng))
  }
  return { queue, index: 0, tally: {}, missed: false, requeued: 0 }
}

const pick = (letters: Letter[], rng: Rng) => letters[Math.floor(rng() * letters.length)]

function preferUnseen(letters: Letter[], queue: Letter[]): Letter[] {
  const unseen = letters.filter((l) => !queue.includes(l))
  return unseen.length ? unseen : letters
}

function tooSoon(queue: Letter[], letter: Letter, poolSize: number): boolean {
  if (poolSize > 2) return queue[queue.length - 1] === letter
  return queue.length >= 3 && queue.slice(-3).every((l) => l === letter)
}

/** Where a missed letter comes back: about `REQUEUE_GAP` later, and not next to itself. */
function requeueSpot(queue: Letter[], index: number, letter: Letter): number | null {
  const ideal = Math.min(index + 1 + REQUEUE_GAP, queue.length)
  if (new Set(queue).size <= 2) return ideal
  const fits = (p: number) => queue[p - 1] !== letter && queue[p] !== letter
  for (let p = ideal; p <= queue.length; p++) if (fits(p)) return p
  for (let p = ideal - 1; p >= index + 2; p--) if (fits(p)) return p
  return null
}

/**
 * A right answer moves on. A wrong one counts once, brings the letter back later, and waits for
 * the right answer.
 */
export function answerDrill(state: DrillState, input: string): DrillState {
  const letter = state.queue[state.index]
  if (input.toUpperCase() === letter) {
    const tally = state.missed ? state.tally : mergeTallies(state.tally, tallyOne(letter, true))
    return { ...state, index: state.index + 1, tally, missed: false }
  }
  if (state.missed) return state
  const queue = [...state.queue]
  const spot = state.requeued < MAX_REQUEUES ? requeueSpot(queue, state.index, letter) : null
  if (spot !== null) queue.splice(spot, 0, letter)
  return {
    ...state,
    queue,
    tally: mergeTallies(state.tally, tallyOne(letter, false)),
    missed: true,
    requeued: state.requeued + (spot === null ? 0 : 1),
  }
}

export function isDrillDone(state: DrillState): boolean {
  return state.index >= state.queue.length
}

/** Prompts still to answer, counting the current one. */
export function drillLeft(state: DrillState): number {
  return state.queue.length - state.index
}
