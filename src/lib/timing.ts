import { MORSE, type Letter } from '../content/morse'

/** One tone, in seconds from the start of the message. */
export interface Mark {
  start: number
  end: number
  long: boolean
  /** Which character of the message it belongs to. */
  char: number
}

/**
 * When each tone of a message starts and ends. Letters play at `wpm`; `spacing` is the overall
 * speed, which stretches only the gaps between letters (Farnsworth timing, ARRL formula).
 */
export function schedule(text: string, wpm: number, spacing: number): Mark[] {
  const dit = 1.2 / wpm
  const gap = spacing < wpm ? (3 / 19) * ((60 * wpm - 37.2 * spacing) / (wpm * spacing)) : 3 * dit
  const marks: Mark[] = []
  let t = 0
  ;[...text].forEach((letter, char) => {
    if (char > 0) t += gap
    ;[...MORSE[letter as Letter]].forEach((element, i) => {
      if (i > 0) t += dit
      const long = element === '-'
      const end = t + (long ? 3 * dit : dit)
      marks.push({ start: t, end, long, char })
      t = end
    })
  })
  return marks
}
