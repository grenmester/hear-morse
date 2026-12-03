import { MORSE, type Letter } from '../content/morse'

/** The rhythm of some letters as short and long beads; the first `shown` are lit. */
export default function Rhythm({ text, shown }: { text: string; shown: number }) {
  const letters = [...text] as Letter[]
  return (
    <span className="rhythm" aria-hidden="true">
      {letters.map((letter, i) => {
        const before = letters.slice(0, i).reduce((n, l) => n + MORSE[l].length, 0)
        return (
          <span key={i} className="strand">
            {[...MORSE[letter]].map((element, j) => (
              <i key={j} className={`${element === '-' ? 'dah' : 'dit'}${before + j < shown ? ' on' : ''}`} />
            ))}
          </span>
        )
      })}
    </span>
  )
}
