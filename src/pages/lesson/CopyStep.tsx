import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import NextLink from '../../components/NextLink'
import Results, { GOOD_SCORE } from '../../components/Results'
import { nextPath, type Lesson } from '../../content/course'
import { score, type Tally } from '../../lib/tally'
import { useKeys } from '../../lib/useKeys'
import LessonCopy from './LessonCopy'

interface Props {
  lesson: Lesson
  onComplete: () => void
  onPractice: () => void
}

export default function CopyStep({ lesson, onComplete, onPractice }: Props) {
  const [tally, setTally] = useState<Tally | null>(null)
  if (!tally) return <LessonCopy lesson={lesson} count={5} pace="stop" onDone={setTally} />
  return <CopyResults lesson={lesson} tally={tally} onComplete={onComplete} onPractice={onPractice} />
}

function CopyResults({ lesson, tally, onComplete, onPractice }: Props & { tally: Tally }) {
  const navigate = useNavigate()
  const good = score(tally).percent >= GOOD_SCORE
  // Runs once, so unmarking the lesson afterwards sticks.
  // oxlint-disable-next-line react/exhaustive-deps
  useEffect(onComplete, [])
  useKeys({ onEnter: () => (good ? navigate(nextPath(lesson)) : onPractice()) })

  return (
    <Results tally={tally} note={good ? 'lesson complete' : 'worth a practice round before moving on'}>
      <button type="button" className={good ? 'secondary' : 'primary'} onClick={onPractice}>
        practice now
      </button>
      <NextLink lesson={lesson} primary={good} />
    </Results>
  )
}
