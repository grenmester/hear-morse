import { useState } from 'react'
import Bead from '../../components/Bead'
import Rhythm from '../../components/Rhythm'
import SoundSwitches from '../../components/SoundSwitches'
import { HOOKS, type Lesson } from '../../content/course'
import { nameOf, spoken } from '../../content/morse'
import { useKeys } from '../../lib/useKeys'
import { usePrompt } from '../../lib/usePlayer'

export default function MeetStep({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const [playing, setPlaying] = useState({ letter: lesson.letters[0], turn: 0 })
  const { replay, shown } = usePrompt(playing.letter, playing.turn)
  useKeys({ onSpace: replay, onEnter: onDone })

  return (
    <section className="meet">
      <div className="cards">
        {lesson.letters.map((letter) => (
          <div key={letter} className="card">
            <button
              type="button"
              className="prompt"
              aria-label={`play ${nameOf(letter)}`}
              onClick={() => setPlaying({ letter, turn: playing.turn + 1 })}
            >
              <Bead>{letter}</Bead>
              <span>hear it</span>
            </button>
            <Rhythm text={letter} shown={letter === playing.letter ? shown : Infinity} />
            <p className="spoken">{spoken(letter)}</p>
            <p>
              {HOOKS[letter]?.map((beat, i) => (
                <span key={i}>
                  {i > 0 && '-'}
                  {beat.long ? <strong>{beat.text}</strong> : beat.text}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <SoundSwitches soundOnly />
      <button type="button" className="primary" onClick={onDone}>
        start the drill
      </button>
    </section>
  )
}
