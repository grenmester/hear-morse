/** International Morse code for everything the lessons teach: "." is a dit, "-" is a dah. */
export const MORSE = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
  J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
  '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----',
  '.': '.-.-.-', ',': '--..--', '?': '..--..',
} as const

/** A character the lessons teach: a letter, digit or punctuation mark. */
export type Letter = keyof typeof MORSE

export const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'] as Letter[]
export const DIGITS = [...'1234567890'] as Letter[]
export const MARKS = [...'.,?'] as Letter[]
export const CHARACTERS = [...LETTERS, ...DIGITS, ...MARKS]

/** Everything with a code, including marks only the translator uses. */
const CODES: Record<string, string> = {
  ...MORSE,
  "'": '.----.', '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...',
  '=': '-...-', '+': '.-.-.', '-': '-....-', '"': '.-..-.', '@': '.--.-.',
}

/** A character's code, or '' if it has none (a space, for one). */
export function codeFor(char: string): string {
  return Object.hasOwn(CODES, char) ? CODES[char] : ''
}

const MARK_NAMES: Partial<Record<Letter, string>> = { '.': 'period', ',': 'comma', '?': 'question mark' }

/** What to call a character in a sentence: "that was ." would be hard to read. */
export function nameOf(letter: Letter): string {
  return MARK_NAMES[letter] ?? letter
}

/** How a letter is said aloud, e.g. "di-dah" for A. A dit is "di" unless it comes last. */
export function spoken(letter: Letter): string {
  const code = [...MORSE[letter]]
  return code.map((e, i) => (e === '-' ? 'dah' : i === code.length - 1 ? 'dit' : 'di')).join('-')
}
