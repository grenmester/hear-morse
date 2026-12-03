import { useState } from 'react'
import NextLink from '../../components/NextLink'
import Results from '../../components/Results'
import type { Lesson } from '../../content/course'
import type { Tally } from '../../lib/tally'
import LessonCopy from './LessonCopy'

/** A longer round that keeps going after mistakes and is scored at the end. */
export default function PracticeStep({ lesson, onAgain }: { lesson: Lesson; onAgain: () => void }) {
  const [tally, setTally] = useState<Tally | null>(null)
  if (!tally) return <LessonCopy lesson={lesson} count={10} pace="keep going" onDone={setTally} />
  return (
    <Results tally={tally}>
      <NextLink lesson={lesson} primary />
      <button type="button" className="secondary" onClick={onAgain}>
        practice again
      </button>
    </Results>
  )
}
