import { codeFor } from '../content/morse'

/** One tone, in seconds from the start of the message. */
export interface Mark {
  start: number
  end: number
}

/**
 * When each tone of a message starts and ends. Letters play at `wpm`; `spacing` is the overall
 * speed, which stretches only the gaps between letters and words (Farnsworth timing, ARRL formula).
 */
export function schedule(text: string, wpm: number, spacing: number): Mark[] {
  const dit = 1.2 / wpm
  const stretched = (60 * wpm - 37.2 * spacing) / (wpm * spacing)
  const gap = (dits: number) => (spacing < wpm ? (dits / 19) * stretched : dits * dit)
  const marks: Mark[] = []
  let t = 0
  let pause = 0
  for (const char of text) {
    if (char === ' ') {
      if (marks.length) pause = gap(7)
      continue
    }
    t += pause
    ;[...codeFor(char)].forEach((element, i) => {
      if (i > 0) t += dit
      const end = t + (element === '-' ? 3 * dit : dit)
      marks.push({ start: t, end })
      t = end
    })
    pause = gap(3)
  }
  return marks
}
