import { codeFor } from '../content/morse'

/** Turns a typed message into characters Morse has codes for, and lists the ones it doesn't. */
export function translate(message: string): { text: string; skipped: string[] } {
  // Accents come off their letters, and curly apostrophes and quotes go straight.
  const plain = message.normalize('NFD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toUpperCase()
  const skipped = new Set<string>()
  let text = ''
  for (const char of plain) {
    if (/\s/.test(char)) text += ' '
    else if (codeFor(char)) text += char
    else skipped.add(char)
  }
  return { text: text.trim().replace(/ +/g, ' '), skipped: [...skipped] }
}

/** Dots and dashes, with a space between letters and a slash between words. */
export function toMorse(text: string): string {
  return [...text].map((char) => codeFor(char) || '/').join(' ')
}
