import { useState } from 'react'
import Rhythm from '../components/Rhythm'
import SoundSwitches from '../components/SoundSwitches'
import SpeedSettings from '../components/SpeedSettings'
import { codeFor } from '../content/morse'
import { SITE } from '../content/site'
import { toMorse, translate } from '../lib/translate'
import { useAfter } from '../lib/useAfter'
import { usePlayer } from '../lib/usePlayer'
import { useTitle } from '../lib/useTitle'

const MAX_LENGTH = 200

/** Text to Morse: to hear, to see as beads, and to copy. */
export default function TranslatePage() {
  const [message, setMessage] = useState('')
  const [copyLabel, setCopyLabel] = useState('copy')
  const { play, cancel, shown, playing } = usePlayer()
  const after = useAfter(message)
  const { text, skipped } = translate(message)
  const morse = toMorse(text)
  useTitle(`translate text to morse code · ${SITE.name}`)

  const write = (next: string) => {
    cancel()
    setCopyLabel('copy')
    setMessage(next)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(morse)
      setCopyLabel('copied')
    } catch {
      setCopyLabel("couldn't copy")
    }
    after(2000, () => setCopyLabel('copy'))
  }

  return (
    <div className="mode">
      <h1>translate</h1>
      <label className="feedback-field">
        <span>your message</span>
        <textarea rows={2} maxLength={MAX_LENGTH} value={message} onChange={(e) => write(e.target.value)} />
      </label>
      {skipped.length > 0 && <p role="status">no morse code for: {skipped.join(' ')}</p>}
      <div className="actions">
        <button type="button" className="primary" disabled={!text} onClick={() => (playing ? cancel() : play(text))}>
          {playing ? 'stop' : 'play'}
        </button>
        <button type="button" className="secondary" disabled={!text} onClick={copy}>
          {copyLabel}
        </button>
      </div>
      <Beads text={text} shown={shown} />
      {text && <p className="dots">{morse}</p>}
      <div className="lesson-tools">
        <SoundSwitches soundOnly />
        <SpeedSettings />
      </div>
    </div>
  )
}

/** Each letter above its beads, kept together by word. */
function Beads({ text, shown }: { text: string; shown: number }) {
  let before = 0
  return (
    <div className="message" aria-hidden="true">
      {text.split(' ').map((word, i) => (
        <span key={i} className="word">
          {[...word].map((char, j) => {
            const lit = shown - before
            before += codeFor(char).length
            return (
              <span key={j}>
                {char}
                <Rhythm text={char} shown={lit} />
              </span>
            )
          })}
        </span>
      ))}
    </div>
  )
}
