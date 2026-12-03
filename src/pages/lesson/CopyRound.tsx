import { useState } from 'react'
import Bead from '../../components/Bead'
import LetterKeys from '../../components/LetterKeys'
import Listen from '../../components/Listen'
import { lettersUpTo, type Lesson } from '../../content/course'
import { pickGroups } from '../../lib/groups'
import { mergeTallies, tallyCopy, type Tally } from '../../lib/tally'
import { useAfter } from '../../lib/useAfter'
import { useKeys } from '../../lib/useKeys'
import { usePrompt } from '../../lib/usePlayer'

const RIGHT_PAUSE = 700
const KEEP_GOING_PAUSE = 1800
/** Silence before each group, in seconds, so it never runs into the last one. */
const LEAD = 0.4

interface Props {
  lesson: Lesson
  count: number
  /** Carry on after a mistake instead of stopping to hear it again. */
  keepGoing?: boolean
  onDone: (tally: Tally) => void
}

/** Plays short groups of letters to type back. */
export default function CopyRound({ lesson, count, keepGoing = false, onDone }: Props) {
  const pool = lettersUpTo(lesson)
  const [groups] = useState(() => pickGroups(lesson, count, Math.random))
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [tally, setTally] = useState<Tally>({})
  const group = groups[index]
  const prompt = usePrompt(group, index, LEAD)
  const after = useAfter(index)
  const checked = typed.length === group.length
  const right = typed === group
  const stopped = checked && !right && !keepGoing

  const next = (total: Tally) => {
    if (index + 1 === groups.length) return onDone(total)
    setTyped('')
    setIndex(index + 1)
  }

  const type = (letter: string) => {
    if (checked || !pool.some((l) => l === letter)) return
    const now = typed + letter
    setTyped(now)
    if (now.length < group.length) return
    const total = mergeTallies(tally, tallyCopy(group, now))
    setTally(total)
    if (now === group) after(RIGHT_PAUSE, () => next(total))
    else if (keepGoing) after(KEEP_GOING_PAUSE, () => next(total))
  }
  const erase = () => {
    if (!checked) setTyped(typed.slice(0, -1))
  }
  useKeys({ onLetter: type, onSpace: prompt.replay, onBackspace: erase, onEnter: () => stopped && next(tally) })

  return (
    <section className="ask">
      <p className="count">
        {index + 1} of {groups.length}
      </p>
      <Listen prompt={prompt} />
      <div className="slots" aria-hidden="true">
        {[...group].map((letter, i) => (
          <Bead key={i} look={checked ? (typed[i] === letter ? 'gold' : 'dim') : undefined}>
            {checked ? letter : typed[i]}
          </Bead>
        ))}
      </div>
      <p className="feedback" role="status">
        {checked && (right ? 'right' : `that was ${group}. you typed ${typed}`)}
      </p>
      <LetterKeys letters={pool} onLetter={type} disabled={stopped} />
      {/* Kept apart from the letters: a double-click on "continue" must not type one. */}
      <div className="what-next" role="group" aria-label="what next">
        {stopped ? (
          <>
            <button type="button" className="secondary" onClick={prompt.replay}>
              hear it again
            </button>
            <button type="button" className="primary" onClick={() => next(tally)}>
              continue
            </button>
          </>
        ) : (
          <button type="button" className="text-button" onClick={erase}>
            delete
          </button>
        )}
      </div>
    </section>
  )
}
