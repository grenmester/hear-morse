import { nameOf, type Letter } from '../content/morse'
import Bead from './Bead'

const KEYBOARD = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM.,?']
/** More letters than this won't fit as big keys on a phone. */
const MAX_BIG_KEYS = 12

interface Props {
  letters: Letter[]
  onLetter: (letter: Letter) => void
  disabled?: boolean
}

/** Letters to tap. The unseen input lets screen readers pass typed letters straight to the page. */
export default function LetterKeys({ letters, onLetter, disabled }: Props) {
  const keyboard = letters.length > MAX_BIG_KEYS
  const rows = keyboard ? KEYBOARD.map((row) => ([...row] as Letter[]).filter((l) => letters.includes(l))).filter((row) => row.length) : [letters]
  return (
    // Keep focus on the input when a letter is tapped, so typing and tapping mix.
    <div className={keyboard ? 'keys keyboard' : 'keys'} role="group" aria-label="letters" onMouseDown={(e) => e.preventDefault()}>
      <input className="typing" aria-label="type what you hear" inputMode="none" autoComplete="off" value="" onChange={() => {}} autoFocus />
      {rows.map((row, i) => (
        <div key={i}>
          {row.map((letter) => (
            <button key={letter} type="button" aria-label={nameOf(letter)} disabled={disabled} onClick={() => onLetter(letter)}>
              <Bead>{letter}</Bead>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
