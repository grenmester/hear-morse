import { Link } from 'react-router'
import { CHARACTERS, nameOf } from '../content/morse'
import { enough, learnedLetters, type LetterChoice, type LetterSet } from '../lib/letterSet'
import Bead from './Bead'
import Choices from './Choices'

const NAMES: Record<LetterSet, string> = { learned: 'learned', all: 'all letters', custom: 'my pick' }

export default function LetterSetPicker({ choice, onChange }: { choice: LetterChoice; onChange: (choice: LetterChoice) => void }) {
  const { set, custom } = choice
  const hasLearned = enough(learnedLetters())
  const sets: LetterSet[] = hasLearned ? ['learned', 'all', 'custom'] : ['all', 'custom']
  return (
    <div className="letter-set">
      {!hasLearned && (
        <p>
          new to morse? <Link to="/learn/1">start with lesson 1</Link>
        </p>
      )}
      <Choices label="which letters" options={sets} value={set} format={(s) => NAMES[s]} onPick={(next) => onChange({ set: next, custom })} />
      {set === 'custom' && (
        <>
          <div className="letter-picker" role="group" aria-label="pick letters">
            {CHARACTERS.map((letter) => {
              const on = custom.includes(letter)
              const next = CHARACTERS.filter((l) => (l === letter ? !on : custom.includes(l)))
              return (
                <button key={letter} type="button" aria-label={`use ${nameOf(letter)}`} aria-pressed={on} onClick={() => onChange({ set, custom: next })}>
                  <Bead look={on ? 'gold' : undefined}>{letter}</Bead>
                </button>
              )
            })}
          </div>
          {!enough(custom) && <p>pick at least two letters (using all for now)</p>}
        </>
      )}
    </div>
  )
}
