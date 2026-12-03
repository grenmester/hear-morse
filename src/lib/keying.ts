import { MORSE, nameOf, spoken, type Letter } from '../content/morse'

/** One tap of the key, in milliseconds. */
export interface Press {
  start: number
  end: number
}

export interface Verdict {
  right: boolean
  /** What to say about it: the rhythm if it was right, or what was sent if not. */
  tip: string
  /** What was sent, and the length of a dit in it. */
  code: string
  unit: number
  /** The sender's usual dit length, updated. */
  dit: number
}

/** A relaxed beginner's dit, until we learn the sender's own. */
export const START_DIT = 120

/** Dahs this much longer than dits are clearly meant as dahs. */
const CLEAR_RATIO = 1.5
const LEARNING_RATE = 0.4

const median = (xs: number[]) => {
  const sorted = [...xs].sort((a, b) => a - b)
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2
}

/** Reads taps as dits and dahs: by comparing them if they differ, or against the usual dit. */
function read(lengths: number[], dit: number): string {
  const [min, max] = [Math.min(...lengths), Math.max(...lengths)]
  const border = max / min >= CLEAR_RATIO ? Math.sqrt(min * max) : 2 * dit
  return lengths.map((length) => (length > border ? '-' : '.')).join('')
}

/** Judges a sent letter by the sender's own speed, so going slowly is never a mistake. */
export function judge(letter: Letter, presses: Press[], dit: number): Verdict {
  const lengths = presses.map((p) => p.end - p.start)
  const code: string = MORSE[letter]
  if (!matches(code, lengths, dit)) {
    const heard = read(lengths, dit)
    const sent = (Object.keys(MORSE) as Letter[]).find((l) => MORSE[l] === heard)
    const was = sent && sent !== letter ? `that was ${nameOf(sent)}` : "that wasn't a letter"
    return { right: false, tip: `${was}. ${nameOf(letter)} is ${spoken(letter)}`, code: heard, unit: unitOf(heard, lengths), dit }
  }
  const unit = unitOf(code, lengths)
  return { right: true, tip: rhythmTip(code, presses, unit), code, unit, dit: dit + (unit - dit) * LEARNING_RATE }
}

const ofKind = (code: string, lengths: number[], kind: string) => lengths.filter((_, i) => code[i] === kind)

function matches(code: string, lengths: number[], dit: number): boolean {
  if (code.length !== lengths.length) return false
  const dits = ofKind(code, lengths, '.')
  const dahs = ofKind(code, lengths, '-')
  if (dits.length && dahs.length) return Math.min(...dahs) >= Math.max(...dits) * CLEAR_RATIO
  // All one kind: there's nothing to compare with except the sender's usual speed.
  const typical = median(lengths)
  return dahs.length ? typical > 2 * dit : typical <= 2 * dit
}

/** The dit length this letter was sent at. */
function unitOf(code: string, lengths: number[]): number {
  const dits = ofKind(code, lengths, '.')
  return dits.length ? median(dits) : median(lengths) / 3
}

/** The one thing most worth fixing, or "good rhythm". Tolerances are wide: this isn't an exam. */
function rhythmTip(code: string, presses: Press[], unit: number): string {
  const lengths = presses.map((p) => p.end - p.start)
  const dahs = ofKind(code, lengths, '-')
  const short = (length: number) => length < unit * 3 * 0.7
  if (dahs.length > 1 && dahs.every(short)) return 'hold your dahs longer, about three dits each'
  for (const [kind, name, ideal] of [['-', 'dah', 3 * unit], ['.', 'dit', unit]] as const) {
    const taps = ofKind(code, lengths, kind)
    for (const [i, length] of taps.entries()) {
      const off = length < ideal * 0.7 ? 'short' : length > ideal * 1.5 ? 'long' : null
      if (off) return `your ${position(i, taps.length)}${name} was a little ${off}`
    }
  }
  const gaps = presses.slice(1).map((p, i) => p.start - presses[i].end)
  return gaps.some((gap) => gap > unit * 2.5) ? 'tap a little closer together' : 'good rhythm'
}

function position(i: number, count: number): string {
  if (count === 1) return ''
  if (i === 0) return 'first '
  return i === count - 1 ? 'last ' : `${['second', 'third', 'fourth'][i - 1]} `
}
