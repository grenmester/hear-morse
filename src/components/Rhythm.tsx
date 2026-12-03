import { codeFor } from '../content/morse'

/** The rhythm of some characters as short and long beads; the first `shown` are lit. */
export default function Rhythm({ text, shown }: { text: string; shown: number }) {
  let tone = 0
  return (
    <span className="rhythm" aria-hidden="true">
      {[...text].map((char, i) => (
        <span key={i} className="strand">
          {[...codeFor(char)].map((element, j) => (
            <i key={j} className={`${element === '-' ? 'dah' : 'dit'}${tone++ < shown ? ' on' : ''}`} />
          ))}
        </span>
      ))}
    </span>
  )
}
