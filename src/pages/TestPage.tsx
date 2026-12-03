import { useState } from 'react'
import Choices from '../components/Choices'
import CopyRound from '../components/CopyRound'
import LetterSetPicker from '../components/LetterSetPicker'
import Results from '../components/Results'
import type { Letter } from '../content/morse'
import { SITE } from '../content/site'
import { pickGroups } from '../lib/groups'
import { lettersFor } from '../lib/letterSet'
import { score, type Tally } from '../lib/tally'
import { useKeys } from '../lib/useKeys'
import { useLetterChoice } from '../lib/useLetterChoice'
import { useTitle } from '../lib/useTitle'

const COUNTS = [10, 25, 50] as const

/** Copying against the clock: the next word plays as soon as one is typed. */
export default function TestPage() {
  const [choice, change] = useLetterChoice()
  const [count, setCount] = useState<(typeof COUNTS)[number]>(10)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<{ tally: Tally; wpm: number } | null>(null)
  const stop = () => {
    setRunning(false)
    setResult(null)
  }
  const start = () => setRunning(true)
  useKeys({ onEnter: result ? stop : running ? undefined : start })
  useTitle(`morse code copying test · ${SITE.name}`)

  return (
    <div className="mode">
      <h1>test</h1>
      {result ? (
        <Results tally={result.tally} note={`${result.wpm} words per minute`}>
          <button type="button" className="primary" onClick={stop}>
            new test
          </button>
        </Results>
      ) : running ? (
        <>
          <Run letters={lettersFor(choice)} count={count} onDone={setResult} />
          <button type="button" className="text-button" onClick={stop}>
            stop
          </button>
        </>
      ) : (
        <section className="setup">
          <p>type each word as you hear it. the next one plays right away, so speed counts.</p>
          <LetterSetPicker choice={choice} onChange={change} />
          <Choices label="length" options={COUNTS} value={count} format={(n) => `${n} words`} onPick={setCount} />
          <button type="button" className="primary" onClick={start}>
            start
          </button>
        </section>
      )}
    </div>
  )
}

interface RunProps {
  letters: Letter[]
  count: number
  onDone: (result: { tally: Tally; wpm: number }) => void
}

function Run({ letters, count, onDone }: RunProps) {
  const [groups] = useState(() => pickGroups(letters, count, Math.random))
  const [startedAt] = useState(() => performance.now())
  const finish = (tally: Tally) => {
    const minutes = (performance.now() - startedAt) / 60000
    // As in typing tests, five letters count as a word.
    onDone({ tally, wpm: minutes > 0 ? Math.round(score(tally).right / 5 / minutes) : 0 })
  }
  return <CopyRound pool={letters} groups={groups} pace="race" onDone={finish} />
}
