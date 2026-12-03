/** International Morse code: "." is a dit (short), "-" is a dah (long). */
export const MORSE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
  J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
} as const

export type Letter = keyof typeof MORSE

export const LETTERS = Object.keys(MORSE) as Letter[]

/** How a letter is said aloud, e.g. "di-dah" for A. A dit is "di" unless it comes last. */
export function spoken(letter: Letter): string {
  const code = [...MORSE[letter]]
  return code.map((e, i) => (e === '-' ? 'dah' : i === code.length - 1 ? 'dit' : 'di')).join('-')
}
