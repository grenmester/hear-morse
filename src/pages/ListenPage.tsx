import { useState } from 'react'
import LetterKeys from '../components/LetterKeys'
import LetterSetPicker from '../components/LetterSetPicker'
import Listen from '../components/Listen'
import { SITE } from '../content/site'
import { nameOf, type Letter } from '../content/morse'
import { answerCard, createDeck, currentCard } from '../lib/deck'
import { lettersFor } from '../lib/letterSet'
import { useAfter } from '../lib/useAfter'
import { useKeys } from '../lib/useKeys'
import { useLetterChoice } from '../lib/useLetterChoice'
import { usePrompt } from '../lib/usePlayer'
import { useTitle } from '../lib/useTitle'

const RIGHT_PAUSE = 500

/** Endless flashcards for the ear. */
export default function ListenPage() {
  const [choice, change] = useLetterChoice()
  const letters = lettersFor(choice)
  useTitle(`listen: morse code flashcards · ${SITE.name}`)
  return (
    <div className="mode">
      <h1>listen</h1>
      <LetterSetPicker choice={choice} onChange={change} />
      {/* New letters, new deck. */}
      <Cards key={letters.join('')} letters={letters} />
    </div>
  )
}

function Cards({ letters }: { letters: Letter[] }) {
  const [deck, setDeck] = useState(() => createDeck(letters, Math.random))
  const [answered, setAnswered] = useState(false)
  const letter = currentCard(deck)
  const prompt = usePrompt(letter, deck.turn)
  const after = useAfter(deck.turn)
  const { right, answered: total, streak, best } = deck.stats

  const answer = (typed: string) => {
    if (answered || !letters.some((l) => l === typed)) return
    // Opened straight from an address, nothing has played yet: this is the tap that allows sound.
    if (!prompt.started) return prompt.replay()
    const next = answerCard(deck, typed)
    if (next.turn === deck.turn) return setDeck(next)
    setAnswered(true)
    after(RIGHT_PAUSE, () => {
      setAnswered(false)
      setDeck(next)
    })
  }
  useKeys({ onLetter: answer, onSpace: prompt.replay })

  return (
    <section className="ask">
      <Listen prompt={prompt} answer={answered ? letter : null} />
      <p className="feedback" role="status">
        {deck.missed && !answered ? `that was ${nameOf(letter)}. hear it again or type ${nameOf(letter)}` : ''}
      </p>
      <LetterKeys letters={letters} onLetter={answer} />
      <p className="stats">{`${right} of ${total} right · streak ${streak} · best ${best}`}</p>
    </section>
  )
}
