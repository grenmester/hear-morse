import { useState } from 'react'
import Bead from '../components/Bead'
import Choices from '../components/Choices'
import LetterSetPicker from '../components/LetterSetPicker'
import Rhythm from '../components/Rhythm'
import SentRhythm from '../components/SentRhythm'
import SoundSwitches from '../components/SoundSwitches'
import { MORSE, nameOf, type Letter } from '../content/morse'
import { SITE } from '../content/site'
import { pickGroups } from '../lib/groups'
import { judge, START_DIT, type Press, type Verdict } from '../lib/keying'
import { lettersFor } from '../lib/letterSet'
import { useSettings } from '../lib/settings'
import { useAfter } from '../lib/useAfter'
import { useKeyer } from '../lib/useKeyer'
import { useLetterChoice } from '../lib/useLetterChoice'
import { usePlayer } from '../lib/usePlayer'
import { useTitle } from '../lib/useTitle'

const KINDS = ['letters', 'words'] as const
type Kind = (typeof KINDS)[number]

const NEXT_PAUSE = 900

/** Tap out letters or words, and see how the rhythm compares. */
export default function SendPage() {
  const [choice, change] = useLetterChoice()
  const [kind, setKind] = useState<Kind>('letters')
  const letters = lettersFor(choice)
  useTitle(`send: practice tapping morse code · ${SITE.name}`)
  return (
    <div className="mode">
      <h1>send</h1>
      <LetterSetPicker choice={choice} onChange={change} />
      <Choices label="what to send" options={KINDS} value={kind} format={(k) => k} onPick={setKind} />
      <Sender key={kind + letters.join('')} letters={letters} kind={kind} />
    </div>
  )
}

/** Something new to send. The first letter has dits and dahs, to learn the sender's speed from. */
function pickNext(letters: Letter[], kind: Kind, last: string | null): string {
  if (kind === 'words') return pickGroups(letters, 2, Math.random).find((g) => g !== last)!
  const others = letters.filter((l) => l !== last)
  const mixed = others.filter((l) => new Set(MORSE[l]).size === 2)
  const from = last === null && mixed.length ? mixed : others
  return from[Math.floor(Math.random() * from.length)]
}

interface Sent {
  letter: Letter
  presses: Press[]
  verdict: Verdict
}

function Sender({ letters, kind }: { letters: Letter[]; kind: Kind }) {
  const { settings } = useSettings()
  const [group, setGroup] = useState(() => pickNext(letters, kind, null))
  const [at, setAt] = useState(0)
  const [dit, setDit] = useState(START_DIT)
  const [last, setLast] = useState<Sent | null>(null)
  const { play, cancel, shown } = usePlayer()
  const after = useAfter(group)
  const done = at === group.length
  const letter = group[Math.min(at, group.length - 1)] as Letter

  const onLetter = (presses: Press[]) => {
    const verdict = judge(letter, presses, dit)
    setLast({ letter, presses, verdict })
    setDit(verdict.dit)
    if (!verdict.right) return
    setAt(at + 1)
    if (at + 1 < group.length) return
    after(NEXT_PAUSE, () => {
      setGroup(pickNext(letters, kind, group))
      setAt(0)
    })
  }
  const keyer = useKeyer({ expected: MORSE[letter].length, dit, sound: settings.sound, disabled: done, onLetter })
  const press = () => {
    cancel()
    keyer.press()
  }

  return (
    <section className="send">
      <div className="slots">
        {[...group].map((char, i) => (
          <span key={i} aria-current={i === at ? 'true' : undefined}>
            <Bead look={i < at ? 'gold' : undefined}>{char}</Bead>
          </span>
        ))}
      </div>
      <div className="rhythm-row">{settings.showIt && <Rhythm text={letter} shown={shown} />}</div>
      <button type="button" className="secondary" onClick={() => play(letter)}>
        hear it
      </button>
      <button
        type="button"
        className={keyer.down ? 'key down' : 'key'}
        onPointerDown={press}
        onPointerUp={keyer.release}
        onPointerCancel={keyer.release}
        onPointerLeave={keyer.release}
        onContextMenu={(e) => e.preventDefault()}
      >
        hold to send
      </button>
      {/* Lets screen readers pass the space bar straight to the page. */}
      <input className="typing" aria-label="hold the space bar to send" inputMode="none" autoComplete="off" value="" onChange={() => {}} autoFocus />
      <p className="feedback" role="status">
        {last && (last.verdict.right ? `${nameOf(last.letter)}: ${last.verdict.tip}` : last.verdict.tip)}
      </p>
      <div className="sent-space">{last && <SentRhythm letter={last.letter} presses={last.presses} verdict={last.verdict} />}</div>
      <SoundSwitches />
    </section>
  )
}
