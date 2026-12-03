import { useState } from 'react'
import CopyRound from '../../components/CopyRound'
import { lettersUpTo, type Lesson } from '../../content/course'
import { pickGroups } from '../../lib/groups'
import type { Tally } from '../../lib/tally'

interface Props {
  lesson: Lesson
  count: number
  pace: 'stop' | 'keep going'
  onDone: (tally: Tally) => void
}

/** A copy round using what a lesson has taught so far, leaning on its new letters. */
export default function LessonCopy({ lesson, count, pace, onDone }: Props) {
  const pool = lettersUpTo(lesson)
  const [groups] = useState(() => pickGroups(pool, count, Math.random, lesson.letters))
  return <CopyRound pool={pool} groups={groups} pace={pace} onDone={onDone} />
}
