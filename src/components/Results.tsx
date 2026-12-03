import { useEffect, useRef, type ReactNode } from 'react'
import { nameOf } from '../content/morse'
import { missedLetters, score, type Tally } from '../lib/tally'
import { usePlayer } from '../lib/usePlayer'
import Bead from './Bead'

/** Below this score, results suggest more practice. Nothing is locked. */
export const GOOD_SCORE = 90

/** A finished round: the score, and missed letters to listen to again. */
export default function Results({ tally, note, children }: { tally: Tally; note?: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const { play } = usePlayer()
  const missed = missedLetters(tally)
  useEffect(() => heading.current?.focus(), [])

  return (
    <section className="results">
      <h2 ref={heading} tabIndex={-1}>
        {score(tally).percent}% right
      </h2>
      {note && <p>{note}</p>}
      {missed.length > 0 && (
        <div className="missed">
          <p id="missed">worth another listen</p>
          <ul aria-labelledby="missed">
            {missed.map((letter) => (
              <li key={letter}>
                <button type="button" aria-label={`play ${nameOf(letter)}`} onClick={() => play(letter)}>
                  <Bead>{letter}</Bead>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="actions">{children}</div>
    </section>
  )
}
