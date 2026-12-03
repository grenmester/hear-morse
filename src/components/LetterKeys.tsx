import type { Letter } from '../content/morse'
import Bead from './Bead'

interface Props {
  letters: Letter[]
  onLetter: (letter: Letter) => void
  disabled?: boolean
}

/** Letters to tap. The unseen input lets screen readers pass typed letters straight to the page. */
export default function LetterKeys({ letters, onLetter, disabled }: Props) {
  return (
    // Keep focus on the input when a letter is tapped, so typing and tapping mix.
    <div className="keys" role="group" aria-label="letters" onMouseDown={(e) => e.preventDefault()}>
      <input className="typing" aria-label="type what you hear" inputMode="none" autoComplete="off" value="" onChange={() => {}} autoFocus />
      {letters.map((letter) => (
        <button key={letter} type="button" disabled={disabled} onClick={() => onLetter(letter)}>
          <Bead>{letter}</Bead>
        </button>
      ))}
    </div>
  )
}
