import { useState } from 'react'
import Bead from '../../components/Bead'
import LetterKeys from '../../components/LetterKeys'
import Listen from '../../components/Listen'
import Results from '../../components/Results'
import { lettersUpTo, type Lesson } from '../../content/course'
import { nameOf, type Letter } from '../../content/morse'
import { answerDrill, createDrill, drillLeft, isDrillDone, type DrillState } from '../../lib/drill'
import { useAfter } from '../../lib/useAfter'
import { useKeys } from '../../lib/useKeys'
import { usePrompt } from '../../lib/usePlayer'

/** A breath between a right answer and the next sound. */
const RIGHT_PAUSE = 500
/** Beads that fit across a phone. */
const STRUNG = 12

interface Props {
  lesson: Lesson
  onDone: () => void
  onAgain: () => void
}

export default function DrillStep({ lesson, onDone, onAgain }: Props) {
  const [drill, setDrill] = useState(() => createDrill(lesson.letters, lettersUpTo(lesson), Math.random))
  if (isDrillDone(drill)) return <DrillResults drill={drill} onDone={onDone} onAgain={onAgain} />
  return <Drill lesson={lesson} drill={drill} setDrill={setDrill} />
}

function Drill({ lesson, drill, setDrill }: { lesson: Lesson; drill: DrillState; setDrill: (next: DrillState) => void }) {
  const pool = lettersUpTo(lesson)
  const letter = drill.queue[drill.index]
  const [answered, setAnswered] = useState(false)
  const [strung, setStrung] = useState<{ letter: Letter; right: boolean }[]>([])
  const prompt = usePrompt(letter, drill.index)
  const after = useAfter(drill.index)

  const answer = (typed: string) => {
    if (answered || !pool.some((l) => l === typed)) return
    const next = answerDrill(drill, typed)
    if (next.index > drill.index) {
      setAnswered(true)
      setStrung([...strung, { letter, right: !drill.missed }])
      after(RIGHT_PAUSE, () => {
        setAnswered(false)
        setDrill(next)
      })
    } else setDrill(next)
  }
  useKeys({ onLetter: answer, onSpace: prompt.replay })

  return (
    <section className="ask">
      <p className="count">{drillLeft(drill)} left</p>
      <Listen prompt={prompt} answer={answered ? letter : null} />
      <p className="feedback" role="status">
        {drill.missed && !answered ? `that was ${nameOf(letter)}. hear it again or type ${nameOf(letter)}` : ''}
      </p>
      <LetterKeys letters={pool} onLetter={answer} />
      <div className="strung" aria-hidden="true">
        {strung.slice(-STRUNG).map(({ letter, right }, i) => (
          <Bead key={i} look={right ? undefined : 'dim'}>
            {letter}
          </Bead>
        ))}
      </div>
    </section>
  )
}

function DrillResults({ drill, onDone, onAgain }: { drill: DrillState; onDone: () => void; onAgain: () => void }) {
  useKeys({ onEnter: onDone })
  return (
    <Results tally={drill.tally}>
      <button type="button" className="primary" onClick={onDone}>
        go to copy
      </button>
      <button type="button" className="secondary" onClick={onAgain}>
        drill again
      </button>
    </Results>
  )
}
